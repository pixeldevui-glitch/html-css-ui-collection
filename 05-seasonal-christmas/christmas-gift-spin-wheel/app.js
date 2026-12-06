const disc = document.getElementById('wheel-disc');
const spinBtn = document.getElementById('spin-btn');
const winBanner = document.getElementById('win-banner');
const winTitle = document.getElementById('win-title');
const badge = document.getElementById('wheel-badge');

const prizes = [
  '🎅 SANTA SPECIAL WISH!',
  '💻 FREE VIP SOURCE CODE!',
  '❄️ MAGICAL SNOW DAY!',
  '☕ COZY HOT COCOA!',
  '🎁 MYSTERY GIFT BOX!',
  '⭐ SANTA VIP JACKPOT!'
];

let totalDeg = 0;
let isSpinning = false;

spinBtn.addEventListener('click', () => {
  if (isSpinning) return;
  isSpinning = true;
  winBanner.classList.remove('won');
  badge.textContent = '🍀 SPINNING... GOOD LUCK!';
  winTitle.textContent = '✨ Spinning the North Pole Wheel...';

  const extraDeg = 1440 + Math.floor(Math.random() * 360);
  totalDeg += extraDeg;
  disc.style.transform = `rotate(${totalDeg}deg)`;

  setTimeout(() => {
    const normalized = (360 - (totalDeg % 360)) % 360;
    const index = Math.floor(normalized / 60);
    badge.textContent = '🏆 JACKPOT LANDED! MERRY XMAS!';
    winBanner.classList.add('won');
    winTitle.textContent = `YOU WON: ${prizes[index]}`;
    isSpinning = false;
  }, 6050);
});
