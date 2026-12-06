const giftBox = document.getElementById('gift-box');
const lightBtn = document.getElementById('light-btn');
const wishCard = document.getElementById('wish-card');
const wishKicker = document.getElementById('wish-kicker');
const wishTitle = document.getElementById('wish-title');
const wishSub = document.getElementById('wish-sub');
const giftPill = document.getElementById('gift-pill');
const xtree = document.getElementById('xtree');
const aurora = document.getElementById('aurora-glow');
const snowLayer = document.getElementById('gift-snow');
const sparkles = document.getElementById('gift-sparkles');

function createSnow(count = 22) {
  const glyphs = ['❄', '•', '✧'];
  for (let i = 0; i < count; i++) {
    const gf = document.createElement('span');
    gf.className = 'gf';
    gf.textContent = glyphs[i % glyphs.length];
    gf.style.left = `${Math.random() * 100}%`;
    gf.style.fontSize = `${10 + Math.random() * 9}px`;
    gf.style.animationDuration = `${4 + Math.random() * 5}s`;
    gf.style.animationDelay = `${Math.random() * 4}s`;
    snowLayer.appendChild(gf);
  }
}

function burstSparkles() {
  const icons = ['✨', '⭐', '🎉', '❄️', '🎄', '🎁'];
  for (let i = 0; i < 14; i++) {
    const sp = document.createElement('span');
    sp.className = 'sparkle-item';
    sp.textContent = icons[i % icons.length];
    sp.style.left = '50%';
    sp.style.top = '48%';
    const angle = (Math.PI * 2 * i) / 14;
    const dist = 85 + Math.random() * 105;
    sp.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    sp.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    sparkles.appendChild(sp);
    setTimeout(() => sp.remove(), 1250);
  }
}

giftBox.addEventListener('click', () => {
  giftBox.classList.add('open');
  wishCard.classList.add('glowing');
  giftPill.textContent = '🎁 GIFT UNBOXED!';
  wishKicker.textContent = '🎄 GIFT UNBOXED • DEC 25';
  wishTitle.textContent = 'HAPPY CHRISTMAS!';
  wishSub.textContent = 'May your holidays glow with peace, joy & magic ❄️❤️';
  burstSparkles();
});

lightBtn.addEventListener('click', () => {
  giftBox.classList.add('open');
  wishCard.classList.add('glowing');
  xtree.classList.add('lit');
  aurora.classList.add('mega');
  lightBtn.classList.add('lit');
  lightBtn.textContent = '🎄 Tree Lit & Glowing!';
  giftPill.textContent = '✨ CHRISTMAS TREE LIT UP!';
  wishTitle.textContent = 'HAPPY CHRISTMAS!';
  burstSparkles();
});

createSnow();
