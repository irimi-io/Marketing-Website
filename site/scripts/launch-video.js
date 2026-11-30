const video = document.querySelector('.launch-video');
const playButton = document.querySelector('.launch-play');

video.controls = false;
playButton.hidden = false;

playButton.addEventListener('click', () => {
  video.play();
});

video.addEventListener('play', () => {
  playButton.hidden = true;
  video.controls = true;
});
