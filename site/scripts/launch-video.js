const video = document.querySelector('.launch-video');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  video.play().catch((error) => console.error('irimi launch video did not autoplay:', error));
}
