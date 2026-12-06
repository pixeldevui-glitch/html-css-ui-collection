const stage = document.getElementById('xmas-stage');
const envelope = document.getElementById('envelope-wrap');
const waxSeal = document.getElementById('wax-seal');
const celebrateBtn = document.getElementById('celebrate-btn');
const snowLayer = document.getElementById('snow-layer');
const confettiBurst = document.getElementById('confetti-burst');

// Generate falling snowflakes
function createSnowfall(count = 22) {
  const glyphs = ['❄', '•', '✧'];
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    flake.className = 'flake';
    flake.textContent = glyphs[i % glyphs.length];
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${10 + Math.random() * 10}px`;
    flake.style.animationDuration = `${4 + Math.random() * 5}s`;
    flake.style.animationDelay = `${Math.random() * 4}s`;
    snowLayer.appendChild(flake);
  }
}

// Launch festive emoji confetti
function launchConfetti() {
  const icons = ['✨', '🎉', '⭐', '🎄', '❄️', '🎁'];
  for (let i = 0; i < 16; i++) {
    const item = document.createElement('span');
    item.className = 'confetti-item';
    item.textContent = icons[i % icons.length];
    item.style.left = '50%';
    item.style.top = '52%';
    const angle = (Math.PI * 2 * i) / 16;
    const dist = 90 + Math.random() * 110;
    item.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    item.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    confettiBurst.appendChild(item);
    setTimeout(() => item.remove(), 1300);
  }
}

waxSeal.addEventListener('click', () => {
  envelope.classList.add('open');
  stage.classList.add('opened');
  launchConfetti();
});

celebrateBtn.addEventListener('click', () => {
  celebrateBtn.classList.add('sent');
  celebrateBtn.textContent = '🎉 Happy Christmas Sent!';
  launchConfetti();
});

createSnowfall();
