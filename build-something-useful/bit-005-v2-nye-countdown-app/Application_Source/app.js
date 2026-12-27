const canvas = document.getElementById('fx');
const ctx = canvas.getContext('2d');
const clockEl = document.getElementById('clock');
const eyeEl = document.getElementById('eyebrow');
let sparks = [];

function burst(cx, cy) {
  const colors = ['#FACC15', '#38BDF8', '#F472B6', '#34D399'];
  const c = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const s = 2 + Math.random() * 5;
    sparks.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, a: 1, c });
  }
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = String(Math.floor(total / 3600)).padStart(2, '0');
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return h + ':' + m + ':' + s;
}

const target = new Date('2027-01-01T00:00:00').getTime();
let demoOverride = false;
document.getElementById('test-btn').addEventListener('click', () => {
  demoOverride = true;
  burst(window.innerWidth * 0.5, window.innerHeight * 0.35);
});

function loop() {
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  ctx.fillStyle = 'rgba(5, 8, 20, 0.25)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  const diff = demoOverride ? 0 : target - Date.now();
  if (diff <= 0) {
    eyeEl.textContent = 'WELCOME TO';
    clockEl.textContent = '2027! 🎉';
    if (Math.random() < 0.08) burst(Math.random() * canvas.width, Math.random() * canvas.height * 0.55);
  } else {
    clockEl.textContent = formatCountdown(diff);
  }
  sparks = sparks.filter((p) => p.a > 0.03);
  for (const p of sparks) {
    p.vy += 0.08; p.x += p.vx; p.y += p.vy; p.a *= 0.96;
    ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
}
loop();