const play = document.querySelector('.watch');
const viewer = document.querySelector('dialog');
const movie = viewer.querySelector('video');
const error = viewer.querySelector('.error');

// With scripts disabled or without dialog support, the link opens the MP4 itself.
if (typeof viewer.showModal === 'function') {
  play.setAttribute('aria-haspopup', 'dialog');
  play.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    viewer.showModal();
    error.hidden = true;
    if (!movie.hasAttribute('src') || movie.error) movie.src = play.href;
    movie.play().catch(() => {
      // If autoplay is restricted the viewer can still use the native play button.
      if (movie.error) error.hidden = false;
    });
  });
  movie.addEventListener('error', () => { error.hidden = false; });
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    movie.pause();
    if (movie.readyState > 0) movie.currentTime = 0;
  });
}
