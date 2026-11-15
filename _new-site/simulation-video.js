(() => {
  const simulations = [
    ['displacement-simulation', 2],
    ['soft-matter-simulation', 3]
  ];

  for (const [id, speed] of simulations) {
    const video = document.getElementById(id);
    if (!video) continue;

    const setInitialSpeed = () => {
      video.defaultPlaybackRate = speed;
      video.playbackRate = speed;
    };

    setInitialSpeed();
    video.addEventListener('loadedmetadata', setInitialSpeed);
  }
})();
