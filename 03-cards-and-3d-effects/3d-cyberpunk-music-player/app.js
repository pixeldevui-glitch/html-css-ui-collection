const playBtn = document.getElementById('btn-play');
const playIcon = document.getElementById('play-icon');
const vinyl = document.getElementById('vinyl-disc');
const visualizer = document.getElementById('visualizer-container');
const nextBtn = document.getElementById('btn-next');
const trackTitle = document.getElementById('track-title');

let isPlaying = true;
vinyl.classList.add('spinning');

playBtn.addEventListener('click', () => {
  isPlaying = !isPlaying;
  if (isPlaying) {
    playIcon.innerText = '❚❚';
    vinyl.classList.add('spinning');
    visualizer.classList.add('visualizer-active');
  } else {
    playIcon.innerText = '▶';
    vinyl.classList.remove('spinning');
    visualizer.classList.remove('visualizer-active');
  }
});

nextBtn.addEventListener('click', () => {
  trackTitle.innerText = 'Neon Horizon // VIP';
});
