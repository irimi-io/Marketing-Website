// As the page scrolls from the landing screen to the essay, the landing fades out and then the essay fades in.
const screen = document.querySelector('.screen');
const landing = [document.querySelector('.masthead'), screen];
const essay = document.querySelector('.reading');

// How far through the first screen of scrolling each fade starts and ends.
const landingFade = [0.05, 0.6];
const essayFade = [0.4, 0.85];

const portion = (value, [start, end]) => Math.min(Math.max((value - start) / (end - start), 0), 1);

function fade() {
  const scrolled = window.scrollY / screen.offsetHeight;
  for (const element of landing) element.style.opacity = 1 - portion(scrolled, landingFade);
  essay.style.opacity = portion(scrolled, essayFade);
}

fade();
window.addEventListener('scroll', fade, { passive: true });
window.addEventListener('resize', fade);
