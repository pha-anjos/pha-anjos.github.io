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

    const configuredRate = Number(group.dataset.playbackRate || 1);
    const playbackRate = Number.isFinite(configuredRate) && configuredRate > 0 ? configuredRate : 1;
    const applyPlaybackRate = video => {
      video.defaultPlaybackRate = playbackRate;
      video.playbackRate = playbackRate;
    };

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
      videos.forEach(applyPlaybackRate);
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

    const cases = [...group.querySelectorAll('.comparison-case')];
    const expansionButtons = [...group.querySelectorAll('[data-comparison-fullscreen]')];
    const exitButton = group.querySelector('[data-comparison-exit-fullscreen]');
    if (cases.length === videos.length && expansionButtons.length && exitButton) {
      let expanded = false;
      let nativeFullscreen = false;
      let returnFocus = null;
      let previousOverflow = '';
      const originalAttributes = new Map(['role', 'aria-modal', 'aria-label'].map(name => [name, group.getAttribute(name)]));
      const label = group.querySelector('figcaption h3')?.textContent || 'Simulation';

      const updateExpansionButtons = view => {
        expansionButtons.forEach(button => {
          const target = button.dataset.comparisonFullscreen;
          button.hidden = expanded && target === view;
          button.setAttribute('aria-pressed', String(expanded && target === view));
          if (target === 'both') button.textContent = expanded ? 'Show both' : 'Full screen: both';
        });
        exitButton.hidden = !expanded;
      };

      const restoreView = () => {
        if (!expanded) return;
        expanded = false;
        nativeFullscreen = false;
        group.classList.remove('comparison-expanded', 'comparison-single-view');
        cases.forEach(item => { item.hidden = false; });
        originalAttributes.forEach((value, name) => {
          if (value === null) group.removeAttribute(name);
          else group.setAttribute(name, value);
        });
        document.body.style.overflow = previousOverflow;
        updateExpansionButtons(null);
        if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
      };

      const closeExpanded = async () => {
        if (document.fullscreenElement === group) {
          try {
            await document.exitFullscreen();
          } catch {
            if (document.fullscreenElement === group) {
              status.textContent = 'Press Esc to exit full screen.';
              return;
            }
          }
        }
        restoreView();
      };

      const openExpanded = view => {
        if (view !== 'both' && !cases[Number(view)]) return;
        if (!expanded) {
          returnFocus = document.activeElement;
          previousOverflow = document.body.style.overflow;
          document.body.style.overflow = 'hidden';
          group.setAttribute('role', 'dialog');
          group.setAttribute('aria-modal', 'true');
          group.setAttribute('aria-label', label + ' video comparison');
          expanded = true;
        }
        group.classList.add('comparison-expanded');
        group.classList.toggle('comparison-single-view', view !== 'both');
        cases.forEach((item, index) => { item.hidden = view !== 'both' && String(index) !== view; });
        updateExpansionButtons(view);
        exitButton.focus({ preventScroll: true });

        if (document.fullscreenElement !== group && document.fullscreenEnabled !== false && typeof group.requestFullscreen === 'function') {
          try {
            Promise.resolve(group.requestFullscreen()).then(() => {
              nativeFullscreen = document.fullscreenElement === group;
              if (!expanded && nativeFullscreen) document.exitFullscreen().catch(() => {});
            }).catch(() => {
              // Keep the expanded in-page view if native fullscreen is unavailable.
            });
          } catch {
            // The same view remains usable without the native fullscreen API.
          }
        }
      };

      expansionButtons.forEach(button => {
        button.hidden = false;
        button.addEventListener('click', () => openExpanded(button.dataset.comparisonFullscreen));
      });
      exitButton.addEventListener('click', closeExpanded);

      document.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement === group) {
          nativeFullscreen = true;
          if (!expanded) document.exitFullscreen().catch(() => {});
        } else if (nativeFullscreen) {
          restoreView();
        }
      });

      document.addEventListener('keydown', event => {
        if (!expanded) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          closeExpanded();
        } else if (event.key === 'Tab') {
          const items = [...group.querySelectorAll('button:not([disabled]):not([hidden]), input:not([disabled]):not([hidden]), a[href]')].filter(item => item.getClientRects().length);
          const first = items[0];
          const last = items[items.length - 1];
          if (!first) return;
          if (event.shiftKey && (document.activeElement === first || !group.contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && (document.activeElement === last || !group.contains(document.activeElement))) {
            event.preventDefault();
            first.focus();
          }
        }
      });
    }

    videos.forEach(video => {
      applyPlaybackRate(video);
      video.controls = false;
      video.addEventListener('loadedmetadata', () => {
        applyPlaybackRate(video);
        update();
      });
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
