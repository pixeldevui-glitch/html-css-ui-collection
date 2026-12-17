const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const igniteBtn = document.getElementById('igniteBtn');
const clearBtn = document.getElementById('clearBtn');

let activeCol = '#38bdf8';
let drawing = false;
let ignited = false;
let strokes = [];
let currentStroke = null;

const stars = Array.from({ length: 48 }, (_, i) => ({
  x: ((i * 151 + 29) % (canvas.width - 30)) + 15,
  y: ((i * 197 + 53) % (canvas.height - 30)) + 15,
  r: 1.2 + (i % 3) * 0.8,
  ph: i * 0.8
}));

document.querySelectorAll('.dot').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.dot').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCol = btn.dataset.col;
  });
});

function getPos(e) {
  const r = canvas.getBoundingClientRect();
  return [
    ((e.clientX - r.left) / r.width) * canvas.width,
    ((e.clientY - r.top) / r.height) * canvas.height
  ];
}

canvas.addEventListener('pointerdown', (e) => {
  drawing = true;
  const pt = getPos(e);
  currentStroke = { col: activeCol, pts: [pt], seed: strokes.length };
  strokes.push(currentStroke);
});

canvas.addEventListener('pointermove', (e) => {
  if (!drawing || !currentStroke) return;
  currentStroke.pts.push(getPos(e));
});

window.addEventListener('pointerup', () => {
  drawing = false;
  currentStroke = null;
});

igniteBtn.addEventListener('click', () => {
  ignited = !ignited;
  igniteBtn.textContent = ignited ? '✏️ Edit Sketch' : '✨ Ignite Space';
});

clearBtn.addEventListener('click', () => {
  strokes = [];
  ignited = false;
  igniteBtn.textContent = '✨ Ignite Space';
});

function render(ms) {
  const t = ms * 0.001;
  ctx.fillStyle = ignited ? '#030612' : '#060914';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (!ignited) {
    ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
    for (let x = 24; x < canvas.width; x += 28) {
      for (let y = 24; y < canvas.height; y += 28) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
  } else {
    for (const s of stars) {
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 3 + s.ph));
      ctx.fillStyle = `rgba(255, 255, 255, ${tw.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (const s of strokes) {
    if (s.pts.length < 2) continue;
    const dy = ignited ? Math.sin(t * 2.5 + s.seed) * 6 : 0;
    ctx.save();
    ctx.strokeStyle = s.col;
    ctx.shadowColor = s.col;
    ctx.shadowBlur = ignited ? 20 : 10;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(s.pts[0][0], s.pts[0][1] + dy);
    for (let i = 1; i < s.pts.length; i++) {
      ctx.lineTo(s.pts[i][0], s.pts[i][1] + dy);
    }
    ctx.stroke();
    ctx.restore();
  }

  requestAnimationFrame(render);
}

requestAnimationFrame(render);
