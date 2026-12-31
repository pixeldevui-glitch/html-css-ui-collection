(() => {
  'use strict';
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  const ui = {
    lvl: document.getElementById('lvlVal'),
    star: document.getElementById('starVal'),
    overlay: document.getElementById('overlay'),
    ovTitle: document.getElementById('ovTitle'),
    ovDesc: document.getElementById('ovDesc'),
    startBtn: document.getElementById('startBtn'),
  };

  let actx = null;
  function sfx(f, d = 0.09, t = 'triangle') {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = t;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.06, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + d);
      o.connect(g);
      g.connect(actx.destination);
      o.start();
      o.stop(actx.currentTime + d);
    } catch (_) {}
  }

  const CHAMBERS = [
    {
      core: { x: 220, y: 230 },
      ropes: [{ ax: 150, ay: 80, len: 170 }, { ax: 380, ay: 95, len: 215 }],
      pod: { x: 520, y: 540, r: 34 },
      stars: [{ x: 350, y: 310 }, { x: 460, y: 410 }, { x: 515, y: 485 }],
    },
    {
      core: { x: 500, y: 210 },
      ropes: [{ ax: 560, ay: 75, len: 155 }, { ax: 300, ay: 90, len: 240 }],
      pod: { x: 190, y: 540, r: 34 },
      stars: [{ x: 360, y: 310 }, { x: 245, y: 410 }, { x: 195, y: 485 }],
    },
    {
      core: { x: 360, y: 190 },
      ropes: [{ ax: 180, ay: 75, len: 220 }, { ax: 540, ay: 75, len: 220 }, { ax: 360, ay: 60, len: 140 }],
      pod: { x: 360, y: 560, r: 34 },
      stars: [{ x: 360, y: 300 }, { x: 360, y: 400 }, { x: 360, y: 490 }],
    },
  ];

  const state = {
    running: false,
    chamberIdx: 0,
    core: { x: 220, y: 230, vx: 0, vy: 0, r: 20 },
    ropes: [],
    pod: { x: 520, y: 540, r: 34 },
    stars: [],
    particles: [],
  };

  function loadChamber(i) {
    state.chamberIdx = i % CHAMBERS.length;
    const c = CHAMBERS[state.chamberIdx];
    state.core = { x: c.core.x, y: c.core.y, vx: 0, vy: 0, r: 20 };
    state.ropes = c.ropes.map((r) => ({ ...r, alive: true }));
    state.pod = { ...c.pod };
    state.stars = c.stars.map((s) => ({ ...s, taken: false }));
    state.particles = [];
    syncUI();
  }

  function syncUI() {
    ui.lvl.textContent = String(state.chamberIdx + 1).padStart(2, '0');
    const got = state.stars.filter((s) => s.taken).length;
    ui.star.textContent = `${got} / ${state.stars.length}`;
  }

  function cutNextRope() {
    if (!state.running) return;
    const rope = state.ropes.find((r) => r.alive);
    if (rope) {
      rope.alive = false;
      sfx(760, 0.08, 'sawtooth');
    }
  }

  function pointToSegDist(px, py, x1, y1, x2, y2) {
    const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2));
    return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
  }

  function update(dt) {
    if (!state.running) return;
    const c = state.core;
    c.vy += 860 * dt;
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.vx *= Math.pow(0.96, dt);

    // Distance constraints for active ropes (iterative solver)
    for (let iter = 0; iter < 4; iter++) {
      for (const r of state.ropes) {
        if (!r.alive) continue;
        const dx = c.x - r.ax;
        const dy = c.y - r.ay;
        const d = Math.hypot(dx, dy) || 1;
        if (d > r.len) {
          const nx = dx / d;
          const ny = dy / d;
          const pull = d - r.len;
          c.x -= nx * pull;
          c.y -= ny * pull;
          const radVel = c.vx * nx + c.vy * ny;
          if (radVel > 0) {
            c.vx -= radVel * nx;
            c.vy -= radVel * ny;
          }
        }
      }
    }

    // Stars
    for (const s of state.stars) {
      if (!s.taken && Math.hypot(c.x - s.x, c.y - s.y) < c.r + 16) {
        s.taken = true;
        sfx(960, 0.09);
      }
    }

    // Pod capture
    if (Math.hypot(c.x - state.pod.x, c.y - state.pod.y) < state.pod.r + 8) {
      sfx(1080, 0.2);
      loadChamber(state.chamberIdx + 1);
      return;
    }

    // Missed bottom -> auto-reset chamber cleanly
    if (c.y > H + 40 || c.x < -40 || c.x > W + 40) {
      sfx(160, 0.16, 'sawtooth');
      loadChamber(state.chamberIdx);
      return;
    }
    syncUI();
  }

  function render() {
    ctx.fillStyle = '#04090b';
    ctx.fillRect(0, 0, W, H);

    // Pod goal
    ctx.fillStyle = 'rgba(52, 211, 153, 0.2)';
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(state.pod.x, state.pod.y, state.pod.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Stars
    for (const s of state.stars) {
      if (s.taken) continue;
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 13, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ropes
    const c = state.core;
    for (const r of state.ropes) {
      if (!r.alive) continue;
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(r.ax, r.ay);
      ctx.lineTo(c.x, c.y);
      ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(r.ax, r.ay, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Energy Core
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (!state.running) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    let cutAny = false;
    for (const r of state.ropes) {
      if (r.alive && pointToSegDist(x, y, r.ax, r.ay, state.core.x, state.core.y) < 34) {
        r.alive = false;
        cutAny = true;
        sfx(760, 0.08, 'sawtooth');
        break;
      }
    }
    if (!cutAny) cutNextRope();
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); cutNextRope(); }
  });
  document.getElementById('cutBtn').addEventListener('click', cutNextRope);
  document.getElementById('resetBtn').addEventListener('click', () => loadChamber(state.chamberIdx));
  ui.startBtn.addEventListener('click', () => {
    state.running = true;
    ui.overlay.classList.add('hidden');
    loadChamber(0);
  });

  loadChamber(0);
  requestAnimationFrame(loop);
})();
