(() => {
  'use strict';
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  const FRUITS = [
    { icon: '🍉', color: '#4ade80' },
    { icon: '🍊', color: '#fb923c' },
    { icon: '🍋', color: '#facc15' },
    { icon: '🍎', color: '#f43f5e' },
    { icon: '🍇', color: '#c084fc' },
  ];

  const ui = {
    score: document.getElementById('scoreVal'),
    combo: document.getElementById('comboVal'),
    life: document.getElementById('lifeVal'),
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

  const state = {
    running: false,
    score: 0,
    combo: 1,
    lives: 3,
    spawnCd: 0.4,
    items: [],
    halves: [],
    trail: [],
    particles: [],
    slicing: false,
  };

  function launchWave() {
    const count = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i++) {
      const isBomb = Math.random() < 0.2;
      const f = FRUITS[Math.floor(Math.random() * FRUITS.length)];
      const x = 140 + Math.random() * (W - 280);
      state.items.push({
        x,
        y: H + 30,
        vx: (W / 2 - x) * (0.35 + Math.random() * 0.4),
        vy: -(680 + Math.random() * 140),
        r: 30,
        isBomb,
        icon: isBomb ? '💣' : f.icon,
        color: isBomb ? '#ef4444' : f.color,
        sliced: false,
      });
    }
  }

  function resetGame() {
    state.running = true;
    state.score = 0;
    state.combo = 1;
    state.lives = 3;
    state.spawnCd = 0.25;
    state.items = [];
    state.halves = [];
    state.trail = [];
    state.particles = [];
    launchWave();
    ui.overlay.classList.add('hidden');
    syncUI();
  }

  function syncUI() {
    ui.score.textContent = String(state.score).padStart(4, '0');
    ui.combo.textContent = 'x' + state.combo;
    ui.life.textContent = '♥'.repeat(Math.max(0, state.lives)) || '0';
  }

  function juiceBurst(x, y, color) {
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 80 + Math.random() * 220;
      state.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.5, color });
    }
  }

  function sliceItem(it) {
    if (it.sliced) return;
    it.sliced = true;
    if (it.isBomb) {
      state.lives -= 1;
      state.combo = 1;
      juiceBurst(it.x, it.y, '#ef4444');
      sfx(130, 0.25, 'sawtooth');
      if (state.lives <= 0) {
        state.running = false;
        ui.ovTitle.textContent = 'BOOM! GAME OVER';
        ui.ovDesc.textContent = `Sliced a Bomb! Final Score: ${state.score}`;
        ui.startBtn.textContent = 'SLICE AGAIN';
        ui.overlay.classList.remove('hidden');
      }
      return;
    }

    state.score += 50 * state.combo;
    state.combo = Math.min(8, state.combo + 1);
    juiceBurst(it.x, it.y, it.color);
    state.halves.push({ x: it.x - 10, y: it.y, vx: -120, vy: -90, color: it.color, life: 0.7 });
    state.halves.push({ x: it.x + 10, y: it.y, vx: 120, vy: -90, color: it.color, life: 0.7 });
    sfx(820, 0.08);
  }

  function katanaSwipeAcross() {
    if (!state.running) return;
    // Slice safe fruits near center band for clean button/keyboard play
    const target = state.items.find((it) => !it.sliced && !it.isBomb && it.y < H - 40);
    if (target) {
      state.trail.push({ x: target.x - 90, y: target.y + 30, life: 0.25 });
      state.trail.push({ x: target.x + 90, y: target.y - 30, life: 0.25 });
      sliceItem(target);
      syncUI();
    } else {
      state.trail.push({ x: 160, y: H * 0.45, life: 0.22 });
      state.trail.push({ x: W - 160, y: H * 0.45, life: 0.22 });
      sfx(540, 0.06);
    }
  }

  function update(dt) {
    if (!state.running) return;
    state.spawnCd -= dt;
    if (state.spawnCd <= 0) {
      launchWave();
      state.spawnCd = 1.65;
    }

    for (const it of state.items) {
      it.vy += 640 * dt;
      it.x += it.vx * dt;
      it.y += it.vy * dt;
    }
    state.items = state.items.filter((it) => !it.sliced && it.y < H + 60);

    for (const h of state.halves) {
      h.vy += 640 * dt;
      h.x += h.vx * dt;
      h.y += h.vy * dt;
      h.life -= dt;
    }
    state.halves = state.halves.filter((h) => h.life > 0);

    for (const tr of state.trail) tr.life -= dt;
    state.trail = state.trail.filter((tr) => tr.life > 0);

    for (const pt of state.particles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
    }
    state.particles = state.particles.filter((pt) => pt.life > 0);
    syncUI();
  }

  function render() {
    ctx.fillStyle = '#0a0608';
    ctx.fillRect(0, 0, W, H);

    // Subtle wood/dojo lines
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.07)';
    ctx.lineWidth = 2;
    for (let y = 80; y < H; y += 90) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Halves
    for (const h of state.halves) {
      ctx.fillStyle = h.color;
      ctx.beginPath();
      ctx.arc(h.x, h.y, 16, 0, Math.PI);
      ctx.fill();
    }

    // Fruits & Bombs
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const it of state.items) {
      ctx.fillStyle = it.isBomb ? 'rgba(239,68,68,0.22)' : 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.arc(it.x, it.y, it.r + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '44px system-ui';
      ctx.fillText(it.icon, it.x, it.y + 3);
    }

    // Katana trail
    if (state.trail.length > 1) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      state.trail.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.stroke();
    }

    for (const pt of state.particles) {
      ctx.fillStyle = pt.color;
      ctx.globalAlpha = Math.max(0, pt.life * 2);
      ctx.fillRect(pt.x - 3, pt.y - 3, 6, 6);
    }
    ctx.globalAlpha = 1;
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  function handleSwipeAt(e) {
    if (!state.running) return;
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    const y = ((e.clientY - r.top) / r.height) * H;
    state.trail.push({ x, y, life: 0.2 });
    if (state.trail.length > 12) state.trail.shift();
    for (const it of state.items) {
      if (!it.sliced && Math.hypot(x - it.x, y - it.y) < it.r + 22) {
        sliceItem(it);
      }
    }
  }

  canvas.addEventListener('pointerdown', (e) => { state.slicing = true; handleSwipeAt(e); });
  canvas.addEventListener('pointermove', (e) => { if (state.slicing) handleSwipeAt(e); });
  window.addEventListener('pointerup', () => (state.slicing = false));
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); katanaSwipeAcross(); }
  });
  document.getElementById('slashBtn').addEventListener('click', katanaSwipeAcross);
  ui.startBtn.addEventListener('click', resetGame);

  render();
  requestAnimationFrame(loop);
})();
