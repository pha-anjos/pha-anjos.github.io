document.querySelectorAll('[data-adhesion-animation]').forEach(container => {
  const image = container.querySelector('[data-animation-image]');
  const button = container.querySelector('[data-animation-toggle]');
  const status = container.querySelector('[data-animation-status]');
  const controls = container.querySelector('.adhesion-animation-controls');
  if (!image || !button || !status || !controls || !image.dataset.animationSrc) return;

  const poster = image.getAttribute('src');
  let playing = false;
  controls.hidden = false;

  button.addEventListener('click', () => {
    playing = !playing;
    button.setAttribute('aria-pressed', String(playing));
    button.textContent = playing ? 'Show still frame' : 'Play animation';
    status.textContent = playing ? 'Loading animation…' : 'Still frame';
    if (playing) {
      const source = new URL(image.dataset.animationSrc, document.baseURI);
      source.searchParams.set('replay', Date.now().toString());
      image.src = source.href;
    } else {
      image.src = poster;
    }
  });

  image.addEventListener('load', () => {
    if (playing) status.textContent = 'Playing';
  });

  image.addEventListener('error', () => {
    if (!playing) return;
    playing = false;
    image.src = poster;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = 'Play animation';
    status.textContent = 'Unable to load the animation. Please try again.';
  });
});
