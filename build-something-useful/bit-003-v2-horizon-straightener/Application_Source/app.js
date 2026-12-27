const out = document.getElementById('out');
const ctx = out.getContext('2d');
const slider = document.getElementById('slider');
const angVal = document.getElementById('ang-val');

// Synthetic tilted landscape source for standalone immediate testing
const src = document.createElement('canvas');
src.width = 480; src.height = 320;
const sctx = src.getContext('2d');
sctx.save();
sctx.translate(240, 160);
sctx.rotate((8.5 * Math.PI) / 180);
sctx.fillStyle = '#0284C7'; sctx.fillRect(-350, -300, 700, 300);
sctx.fillStyle = '#F59E0B'; sctx.beginPath(); sctx.arc(0, -10, 48, 0, Math.PI * 2); sctx.fill();
sctx.fillStyle = '#0F172A'; sctx.fillRect(-350, 0, 700, 300);
sctx.restore();

function computeCropScale(w, h, rad) {
  const a = Math.abs(rad);
  if (a < 1e-6) return 1;
  const sinA = Math.sin(a), cosA = Math.cos(a);
  return Math.max((w * cosA + h * sinA) / w, (w * sinA + h * cosA) / h);
}

function render(deg) {
  angVal.textContent = deg.toFixed(1);
  const rad = (deg * Math.PI) / 180;
  const scale = computeCropScale(out.width, out.height, rad);
  ctx.clearRect(0, 0, out.width, out.height);
  ctx.save();
  ctx.translate(out.width / 2, out.height / 2);
  ctx.rotate(rad);
  ctx.scale(scale, scale);
  ctx.drawImage(src, -out.width / 2, -out.height / 2);
  ctx.restore();
}

slider.addEventListener('input', () => render(Number(slider.value)));
document.getElementById('dl-btn').addEventListener('click', () => {
  const a = document.createElement('a');
  a.download = 'straightened.png';
  a.href = out.toDataURL('image/png');
  a.click();
});
render(-8.5);