const canvas = document.getElementById('cloth');
const ctx = canvas.getContext('2d');

const COLS = 22;
const ROWS = 15;
const SPACING = 21;

let points = [];
let links = [];
let mouse = { down: false, x: 0, y: 0, px: 0, py: 0 };

function initCloth() {
  points = [];
  links = [];
  const startX = (canvas.width - (COLS - 1) * SPACING) * 0.5;
  const startY = 60;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = startX + c * SPACING;
      const y = startY + r * SPACING;
      points.push({ x, y, oldX: x, oldY: y, pinned: r === 0 && (c % 2 === 0 || c === COLS - 1) });
    }
  }

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      if (c < COLS - 1) links.push({ a: i, b: i + 1, active: true });
      if (r < ROWS - 1) links.push({ a: i, b: i + COLS, active: true });
    }
  }
}

function distToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const lenSq = dx * dx + dy * dy || 1;
  const u = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  return Math.hypot(px - (ax + u * dx), py - (ay + u * dy));
}

function step(timeMs) {
  const t = timeMs * 0.001;
  const windX = Math.sin(t * 2.4) * 0.22 + 0.06;

  for (const p of points) {
    if (p.pinned) continue;
    const vx = (p.x - p.oldX) * 0.985;
    const vy = (p.y - p.oldY) * 0.985;
    p.oldX = p.x;
    p.oldY = p.y;
    p.x += vx + windX;
    p.y += vy + 0.42;
    if (p.y > canvas.height - 14) p.y = canvas.height - 14;
  }

  if (mouse.down) {
    for (const l of links) {
      if (!l.active) continue;
      const pa = points[l.a], pb = points[l.b];
      const mx = (pa.x + pb.x) * 0.5, my = (pa.y + pb.y) * 0.5;
      if (distToSegment(mx, my, mouse.px, mouse.py, mouse.x, mouse.y) < 18) {
        l.active = false;
      }
    }
  }

  for (let iter = 0; iter < 5; iter++) {
    for (const l of links) {
      if (!l.active) continue;
      const pa = points[l.a], pb = points[l.b];
      const dx = pb.x - pa.x, dy = pb.y - pa.y;
      const d = Math.hypot(dx, dy) || 0.001;
      const diff = (SPACING - d) / d;
      const ox = dx * diff * 0.5, oy = dy * diff * 0.5;
      if (!pa.pinned && !pb.pinned) {
        pa.x -= ox; pa.y -= oy;
        pb.x += ox; pb.y += oy;
      } else if (pa.pinned && !pb.pinned) {
        pb.x += ox * 2; pb.y += oy * 2;
      } else if (!pa.pinned && pb.pinned) {
        pa.x -= ox * 2; pa.y -= oy * 2;
      }
    }
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 2;
  for (const l of links) {
    if (!l.active) continue;
    const pa = points[l.a], pb = points[l.b];
    const hue = 195 + ((pa.y - 60) / 340) * 145;
    ctx.strokeStyle = `hsla(${hue}, 88%, 62%, 0.9)`;
    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.stroke();
  }

  if (mouse.down) {
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(mouse.px, mouse.py);
    ctx.lineTo(mouse.x, mouse.y);
    ctx.stroke();
  }

  mouse.px = mouse.x;
  mouse.py = mouse.y;
  requestAnimationFrame(step);
}

canvas.addEventListener('pointerdown', (e) => {
  const r = canvas.getBoundingClientRect();
  mouse.down = true;
  mouse.x = mouse.px = e.clientX - r.left;
  mouse.y = mouse.py = e.clientY - r.top;
});

canvas.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  mouse.x = e.clientX - r.left;
  mouse.y = e.clientY - r.top;
});

window.addEventListener('pointerup', () => { mouse.down = false; });
document.getElementById('resetBtn').addEventListener('click', initCloth);

initCloth();
requestAnimationFrame(step);
