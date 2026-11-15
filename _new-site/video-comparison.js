(() => {
  document.querySelectorAll('[data-video-comparison]').forEach(group => {
    const videos = [...group.querySelectorAll('video')];
    const controls = group.querySelector('.comparison-controls');
    const playButton = group.querySelector('[data-comparison-play]');
    const restartButton = group.querySelector('[data-comparison-restart]');
    const progress = group.querySelector('[data-comparison-progress]');
    const timeLabel = group.querySelector('[data-comparison-time]');
    const status = group.querySelector('.comparison-status');
    if (videos.length < 2 || !controls || !playButton || !restartButton || !progress || !timeLabel) return;

    let playing = false;
    let frame = 0;
    let requestVersion = 0;
    const duration = () => Math.min(...videos.map(video => Number.isFinite(video.duration) ? video.duration : 0));

    const update = () => {
      const end = duration();
      const time = Math.min(videos[0].currentTime, end);
      const ready = videos.every(video => video.readyState >= 1);
      playButton.disabled = !ready;
      restartButton.disabled = !ready;
      progress.disabled = !ready;
      progress.max = String(end || 1);
      progress.value = String(time);
      timeLabel.textContent = time.toFixed(1) + ' / ' + end.toFixed(1) + ' s';
      playButton.textContent = playing ? 'Pause both' : 'Play both';
      playButton.setAttribute('aria-pressed', String(playing));
    };

    const seekTogether = time => {
      const target = Math.max(0, Math.min(time, duration()));
      videos.forEach(video => {
        if (video.readyState >= 1 && Math.abs(video.currentTime - target) > 0.0001) {
          video.currentTime = target;
        }
      });
      update();
    };

    const pauseTogether = () => {
      requestVersion += 1;
      playing = false;
      cancelAnimationFrame(frame);
      videos.forEach(video => video.pause());
      seekTogether(videos[0].currentTime);
      update();
    };

    const monitor = () => {
      cancelAnimationFrame(frame);
      const tick = () => {
        if (!playing) return;
        const leader = videos[0];
        if (!videos.some(video => video.seeking)) {
          videos.slice(1).forEach(video => {
            if (video.readyState >= 2 && Math.abs(video.currentTime - leader.currentTime) > 0.1) {
              video.currentTime = leader.currentTime;
            }
          });
        }
        update();
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const playTogether = async () => {
      if (videos.some(video => video.ended) || videos[0].currentTime >= duration() - 0.025) {
        seekTogether(0);
      } else {
        seekTogether(videos[0].currentTime);
      }
      const version = ++requestVersion;
      playing = true;
      status.textContent = '';
      update();
      const results = await Promise.allSettled(videos.map(video => video.play()));
      if (version !== requestVersion || !playing) return;
      if (results.some(result => result.status === 'rejected')) {
        pauseTogether();
        status.textContent = 'Unable to start both videos. Please try again.';
        return;
      }
      monitor();
    };

    playButton.addEventListener('click', () => {
      if (playing) pauseTogether();
      else playTogether();
    });
    restartButton.addEventListener('click', () => {
      pauseTogether();
      seekTogether(0);
      playTogether();
    });
    progress.addEventListener('input', () => seekTogether(Number(progress.value)));

    videos.forEach(video => {
      video.controls = false;
      video.addEventListener('loadedmetadata', update);
      video.addEventListener('ended', () => {
        pauseTogether();
        seekTogether(duration());
      });
      video.addEventListener('error', () => {
        pauseTogether();
        status.textContent = 'A simulation video could not be loaded.';
      });
    });

    controls.hidden = false;
    update();
  });
})();
