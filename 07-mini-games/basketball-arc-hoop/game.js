(() => {
  'use strict';
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  const ui = {
    score: document.getElementById('scoreVal'),
    strk: document.getElementById('strkVal'),
    ball: document.getElementById('ballVal'),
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
    streak: 0,
    ballsLeft: 10,
    time: 0,
    hoop: { x: 540, y: 220, w: 78 },
    ball: { x: 140, y: 470, vx: 0, vy: 0, r: 20, inFlight: false, scored: false },
    dragging: false,
    dragX: 140,
    dragY: 470,
    swishText: 0,
  };

  function resetBall() {
    state.ball = { x: 140, y: 470, vx: 0, vy: 0, r: 20, inFlight: false, scored: false };
  }

  function resetGame() {
    state.running = true;
    state.score = 0;
    state.streak = 0;
    state.ballsLeft = 10;
    state.time = 0;
    state.swishText = 0;
    resetBall();
    ui.overlay.classList.add('hidden');
    syncUI();
  }

  function syncUI() {
    ui.score.textContent = String(state.score).padStart(2, '0');
    ui.strk.textContent = state.streak;
    ui.ball.textContent = state.ballsLeft;
  }

  function launch(vx, vy) {
    if (!state.running || state.ball.inFlight || state.ballsLeft <= 0) return;
    state.ballsLeft -= 1;
    state.ball.inFlight = true;
    state.ball.scored = false;
    state.ball.vx = vx;
    state.ball.vy = vy;
    sfx(420, 0.1);
    syncUI();
  }

  function autoShoot() {
    if (!state.running || state.ball.inFlight) return;
    // Compute clean parabolic shot toward current hoop position
    const dx = state.hoop.x - state.ball.x;
    const dy = (state.hoop.y - 10) - state.ball.y;
    const flightT = 1.05;
    const g = 920;
    const vx = dx / flightT;
    const vy = (dy - 0.5 * g * flightT * flightT) / flightT;
    launch(vx, vy);
  }

  function update(dt) {
    if (!state.running) return;
    state.time += dt;
    if (state.swishText > 0) state.swishText -= dt;

    // Gentle hoop oscillation
    state.hoop.y = 220 + Math.sin(state.time * 1.4) * 48;

    const b = state.ball;
    if (b.inFlight) {
      b.vy += 920 * dt;
      const prevY = b.y;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      // Backboard bounce
      const boardX = state.hoop.x + state.hoop.w / 2 + 8;
      if (b.x + b.r > boardX && b.x - b.r < boardX + 12 && b.y > state.hoop.y - 95 && b.y < state.hoop.y + 18) {
        b.vx = -Math.abs(b.vx) * 0.7;
        b.x = boardX - b.r - 1;
        sfx(300, 0.05);
      }

      // Check swish through rim from above
      if (!b.scored && b.vy > 0 && prevY <= state.hoop.y && b.y >= state.hoop.y) {
        if (Math.abs(b.x - state.hoop.x) < state.hoop.w * 0.44) {
          b.scored = true;
          state.streak += 1;
          state.score += 2 + (state.streak > 1 ? 1 : 0);
          state.swishText = 1.0;
          sfx(940, 0.16);
        }
      }

      if (b.y > H + 40 || b.x > W + 40 || b.x < -40) {
        if (!b.scored) state.streak = 0;
        if (state.ballsLeft <= 0) {
          state.running = false;
          ui.ovTitle.textContent = 'FINAL BUZZER!';
          ui.ovDesc.textContent = `Scored ${state.score} Points in 10 shots!`;
          ui.startBtn.textContent = 'PLAY AGAIN';
          ui.overlay.classList.remove('hidden');
        } else {
          resetBall();
        }
      }
      syncUI();
    }
  }

  function render() {
    ctx.fillStyle = '#0a0605';
    ctx.fillRect(0, 0, W, H);

    // Court floor
    ctx.fillStyle = '#29150b';
    ctx.fillRect(0, 520, W, 80);
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 520); ctx.lineTo(W, 520); ctx.stroke();

    // Hoop backboard, rim, and net
    const h = state.hoop;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(h.x + h.w / 2 + 8, h.y - 95, 12, 110);
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(h.x - h.w / 2 + 6, h.y); ctx.lineTo(h.x - h.w / 4, h.y + 52);
    ctx.moveTo(h.x + h.w / 2 - 6, h.y); ctx.lineTo(h.x + h.w / 4, h.y + 52);
    ctx.moveTo(h.x - h.w / 4, h.y + 52); ctx.lineTo(h.x + h.w / 4, h.y + 52);
    ctx.stroke();

    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(h.x - h.w / 2, h.y);
    ctx.lineTo(h.x + h.w / 2, h.y);
    ctx.stroke();

    // Aim trajectory preview when dragging
    const b = state.ball;
    if (state.dragging) {
      const vx = (b.x - state.dragX) * 5.2;
      const vy = (b.y - state.dragY) * 5.2;
      ctx.fillStyle = '#facc15';
      for (let t = 0.08; t < 0.85; t += 0.08) {
        const px = b.x + vx * t;
        const py = b.y + vy * t + 0.5 * 920 * t * t;
        ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Basketball
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#431407';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(b.x - b.r, b.y); ctx.lineTo(b.x + b.r, b.y);
    ctx.moveTo(b.x, b.y - b.r); ctx.lineTo(b.x, b.y + b.r);
    ctx.stroke();

    if (state.swishText > 0) {
      ctx.fillStyle = '#4ade80';
      ctx.font = '800 30px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('SWISH! +2', h.x, h.y - 60);
    }
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  function toCanvas(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * W,
      y: ((e.clientY - r.top) / r.height) * H,
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (!state.running || state.ball.inFlight) return;
    const pt = toCanvas(e);
    if (Math.hypot(pt.x - state.ball.x, pt.y - state.ball.y) < 75) {
      state.dragging = true;
      state.dragX = pt.x;
      state.dragY = pt.y;
    } else {
      autoShoot();
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const pt = toCanvas(e);
    state.dragX = pt.x;
    state.dragY = pt.y;
  });
  window.addEventListener('pointerup', () => {
    if (!state.dragging) return;
    state.dragging = false;
    const vx = (state.ball.x - state.dragX) * 5.2;
    const vy = (state.ball.y - state.dragY) * 5.2;
    if (Math.hypot(vx, vy) > 120) launch(vx, vy);
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); autoShoot(); }
  });
  document.getElementById('shootBtn').addEventListener('click', autoShoot);
  ui.startBtn.addEventListener('click', resetGame);

  render();
  requestAnimationFrame(loop);
})();
