const canvas = document.getElementById('preview');
const ctx = canvas.getContext('2d');
const swatchesEl = document.getElementById('swatches');
const ctaBtn = document.getElementById('cta-preview');
const cssOut = document.getElementById('css-out');

function drawDefaultSunset() {
  const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  g.addColorStop(0, '#1E1B4B'); g.addColorStop(0.45, '#EC4899'); g.addColorStop(0.75, '#FF6B4A'); g.addColorStop(1, '#FACC15');
  ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(240, 145, 44, 0, Math.PI * 2); ctx.fill();
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function extractPalette() {
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const buckets = new Map();
  for (let i = 0; i < data.length; i += 16) {
    const r = Math.round(data[i] / 24) * 24;
    const g = Math.round(data[i + 1] / 24) * 24;
    const b = Math.round(data[i + 2] / 24) * 24;
    const hex = rgbToHex(Math.min(255, r), Math.min(255, g), Math.min(255, b));
    buckets.set(hex, (buckets.get(hex) || 0) + 1);
  }
  const top = [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([h]) => h);
  swatchesEl.innerHTML = '';
  top.forEach((hex) => {
    const btn = document.createElement('button');
    btn.className = 'swatch'; btn.style.background = hex; btn.textContent = hex;
    btn.onclick = () => {
      ctaBtn.style.background = hex;
      cssOut.textContent = '--accent: ' + hex + ';';
      navigator.clipboard?.writeText(cssOut.textContent);
    };
    swatchesEl.appendChild(btn);
  });
}

document.getElementById('extract-btn').addEventListener('click', extractPalette);
document.getElementById('file-input').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => { ctx.drawImage(img, 0, 0, canvas.width, canvas.height); extractPalette(); };
  img.src = URL.createObjectURL(file);
});

drawDefaultSunset();
extractPalette();