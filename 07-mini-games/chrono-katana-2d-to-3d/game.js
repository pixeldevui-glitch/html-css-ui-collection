(() => {
  'use strict';
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const GROUND_Y = 580;

  const ui = {
    score: document.getElementById('scoreVal'),
    combo: document.getElementById('comboVal'),
    life: document.getElementById('lifeVal'),
    furyFill: document.getElementById('furyFill'),
    furyPct: document.getElementById('furyPct'),
    modeBadge: document.getElementById('modeBadge'),
    overlay: document.getElementById('overlay'),
    overlayTitle: document.getElementById('overlayTitle'),
    overlayDesc: document.getElementById('overlayDesc'),
    startBtn: document.getElementById('startBtn'),
  };

  let audioCtx = null;
  function beep(freq, dur, type = 'sawtooth', vol = 0.08) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  const state = {
    running: false,
    paused: false,
    mode: '2d', // '2d' or '3d'
    score: 0,
    combo: 1,
    lives: 3,
    fury: 0,
    time: 0,
    shake: 0,
    morphFlash: 0,
    slashTimer: 0,
    invuln: 0,
    player2D: { x: 150, y: GROUND_Y, vy: 0, onGround: true },
    lane3D: 1, // 0, 1, 2
    lane3DX: 0,
    entities2D: [],
    entities3D: [],
    particles: [],
    spawnCd: 0.7,
    buildings: Array.from({ length: 12 }, (_, i) => ({
      x: i * 95,
      w: 75,
      h: 120 + ((i * 53) % 190),
    })),
  };

  function resetGame() {
    state.running = true;
    state.paused = false;
    state.mode = '2d';
    state.score = 0;
    state.combo = 1;
    state.lives = 3;
    state.fury = 0;
    state.time = 0;
    state.shake = 0;
    state.morphFlash = 0;
    state.slashTimer = 0;
    state.invuln = 0;
    state.player2D = { x: 150, y: GROUND_Y, vy: 0, onGround: true };
    state.lane3D = 1;
    state.lane3DX = 0;
    state.entities2D = [];
    state.entities3D = [];
    state.particles = [];
    state.spawnCd = 0.5;
    ui.overlay.classList.add('hidden');
    syncUI();
  }

  function syncUI() {
    ui.score.textContent = String(Math.floor(state.score)).padStart(5, '0');
    ui.combo.textContent = 'x' + state.combo;
    ui.life.textContent = '♥'.repeat(Math.max(0, state.lives)) || '0';
    const pct = Math.max(0, Math.min(100, Math.round(state.fury)));
    ui.furyFill.style.width = pct + '%';
    ui.furyPct.textContent = pct + '%';
    if (state.mode === '3d') {
      ui.modeBadge.textContent = '3D WARP OVERDRIVE';
      ui.modeBadge.classList.add('mode3d');
    } else {
      ui.modeBadge.textContent = '2D ROOFTOP';
      ui.modeBadge.classList.remove('mode3d');
    }
  }

  function burst(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 90 + Math.random() * 260;
      state.particles.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        color,
        size: 2 + Math.random() * 4,
      });
    }
  }

  function doJump() {
    if (!state.running || state.paused) return;
    if (state.mode === '2d' && state.player2D.onGround) {
      state.player2D.vy = -720;
      state.player2D.onGround = false;
      beep(420, 0.12, 'triangle');
    }
  }

  function doLane(dir) {
    if (!state.running || state.paused) return;
    if (state.mode === '3d') {
      state.lane3D = Math.max(0, Math.min(2, state.lane3D + dir));
      beep(340, 0.08, 'sine');
    }
  }

  function doSlash() {
    if (!state.running || state.paused) return;
    state.slashTimer = 0.22;
    beep(760, 0.09, 'sawtooth', 0.07);

    if (state.mode === '2d') {
      const px = state.player2D.x;
      const py = state.player2D.y - 28;
      for (const e of state.entities2D) {
        if (!e.dead && e.kind === 'drone' && Math.abs(e.x - (px + 65)) < 85 && Math.abs(e.y - py) < 85) {
          e.dead = true;
          state.score += 100 * state.combo;
          state.combo = Math.min(8, state.combo + 1);
          state.fury = Math.min(100, state.fury + 20);
          state.shake = 7;
          burst(e.x, e.y, '#22d3ee', 18);
          beep(980, 0.11, 'square', 0.07);
        }
      }
    } else {
      for (const e of state.entities3D) {
        if (!e.dead && e.kind === 'drone3d' && e.lane === state.lane3D && e.z < 3.6 && e.z > 0.35) {
          e.dead = true;
          state.score += 220 * state.combo;
          state.combo = Math.min(12, state.combo + 1);
          state.shake = 10;
          const p = project3D((e.lane - 1) * 1.4, 0.25, e.z);
          burst(p.x, p.y, '#f43f5e', 22);
          beep(1120, 0.12, 'sawtooth', 0.08);
        }
      }
    }

    if (state.mode === '2d' && state.fury >= 100) {
      enter3DMode();
    }
  }

  function enter3DMode() {
    state.mode = '3d';
    state.morphFlash = 0.9;
    state.entities2D = [];
    state.entities3D = [];
    state.spawnCd = 0.45;
    state.shake = 14;
    beep(540, 0.25, 'sawtooth', 0.1);
  }

  function damagePlayer(x, y) {
    if (state.invuln > 0) return;
    state.lives -= 1;
    state.combo = 1;
    state.invuln = 1.1;
    state.shake = 14;
    burst(x, y, '#f43f5e', 24);
    beep(130, 0.25, 'sawtooth', 0.11);
    if (state.lives <= 0) {
      state.running = false;
      ui.overlayTitle.textContent = 'BLADE SHATTERED';
      ui.overlayDesc.textContent = `Final Score: ${Math.floor(state.score)} — Hit Ignite Blade to run again.`;
      ui.startBtn.textContent = 'PLAY AGAIN';
      ui.overlay.classList.remove('hidden');
    }
  }

  function spawn2D() {
    const r = Math.random();
    if (r < 0.45) {
      state.entities2D.push({ kind: 'drone', x: W + 50, y: GROUND_Y - (Math.random() < 0.5 ? 36 : 120), vx: -360, dead: false });
    } else if (r < 0.78) {
      state.entities2D.push({ kind: 'spike', x: W + 50, y: GROUND_Y, vx: -360, dead: false });
    } else {
      state.entities2D.push({ kind: 'orb', x: W + 50, y: GROUND_Y - 125, vx: -340, dead: false });
    }
  }

  function spawn3D() {
    const lane = Math.floor(Math.random() * 3);
    const r = Math.random();
    state.entities3D.push({
      kind: r < 0.62 ? 'drone3d' : (r < 0.84 ? 'wall3d' : 'orb3d'),
      lane,
      z: 10.5,
      dead: false,
    });
  }

  function project3D(wx, wy, z) {
    const fov = 360;
    const pz = Math.max(0.25, z);
    const scale = fov / pz;
    return {
      x: W * 0.5 + wx * scale,
      y: H * 0.46 + wy * scale,
      scale,
    };
  }

  function update(dt) {
    if (!state.running || state.paused) return;
    state.time += dt;
    state.score += dt * (state.mode === '3d' ? 85 : 35);
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 28);
    if (state.morphFlash > 0) state.morphFlash = Math.max(0, state.morphFlash - dt * 1.4);
    if (state.slashTimer > 0) state.slashTimer = Math.max(0, state.slashTimer - dt);
    if (state.invuln > 0) state.invuln = Math.max(0, state.invuln - dt);

    for (const b of state.buildings) {
      b.x -= 110 * dt;
      if (b.x + b.w < 0) b.x += state.buildings.length * 95;
    }

    if (state.mode === '2d') {
      const p = state.player2D;
      p.vy += 1950 * dt;
      p.y += p.vy * dt;
      if (p.y >= GROUND_Y) {
        p.y = GROUND_Y;
        p.vy = 0;
        p.onGround = true;
      }

      state.spawnCd -= dt;
      if (state.spawnCd <= 0) {
        spawn2D();
        state.spawnCd = 0.65 + Math.random() * 0.55;
      }

      for (const e of state.entities2D) {
        e.x += e.vx * dt;
        if (e.dead) continue;
        const dx = Math.abs(e.x - p.x);
        const dy = Math.abs(e.y - (p.y - 26));
        if (e.kind === 'orb' && dx < 38 && dy < 48) {
          e.dead = true;
          state.score += 75;
          state.fury = Math.min(100, state.fury + 16);
          burst(e.x, e.y, '#facc15', 12);
          beep(880, 0.09, 'sine');
          if (state.fury >= 100) enter3DMode();
        } else if (e.kind === 'spike' && dx < 28 && Math.abs(p.y - GROUND_Y) < 28) {
          e.dead = true;
          damagePlayer(p.x, p.y - 20);
        } else if (e.kind === 'drone' && dx < 30 && dy < 34) {
          e.dead = true;
          damagePlayer(p.x, p.y - 24);
        }
      }
      state.entities2D = state.entities2D.filter((e) => !e.dead && e.x > -80);
    } else {
      // 3D Warp Mode
      const targetX = (state.lane3D - 1) * 1.4;
      state.lane3DX += (targetX - state.lane3DX) * Math.min(1, dt * 14);
      state.fury = Math.max(0, state.fury - dt * 11.5);
      if (state.fury <= 0) {
        state.mode = '2d';
        state.morphFlash = 0.7;
        state.entities3D = [];
      }

      state.spawnCd -= dt;
      if (state.spawnCd <= 0) {
        spawn3D();
        state.spawnCd = 0.42 + Math.random() * 0.35;
      }

      for (const e of state.entities3D) {
        e.z -= 4.8 * dt;
        if (e.dead) continue;
        if (e.z <= 1.05 && e.z >= 0.45 && e.lane === state.lane3D) {
          e.dead = true;
          const p = project3D((e.lane - 1) * 1.4, 0.3, e.z);
          if (e.kind === 'orb3d') {
            state.score += 180;
            state.fury = Math.min(100, state.fury + 12);
            burst(p.x, p.y, '#facc15', 14);
            beep(920, 0.09, 'sine');
          } else {
            damagePlayer(p.x, p.y);
          }
        }
      }
      state.entities3D = state.entities3D.filter((e) => !e.dead && e.z > 0.25);
    }

    for (const pt of state.particles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
    }
    state.particles = state.particles.filter((pt) => pt.life > 0);
    syncUI();
  }

  function draw2D() {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#070b1a');
    grad.addColorStop(1, '#121a3a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Skyline
    for (const b of state.buildings) {
      ctx.fillStyle = '#0d132b';
      ctx.fillRect(b.x, GROUND_Y - b.h, b.w, b.h);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.18)';
      for (let wy = GROUND_Y - b.h + 14; wy < GROUND_Y - 14; wy += 22) {
        ctx.fillRect(b.x + 12, wy, 10, 8);
        ctx.fillRect(b.x + 42, wy, 10, 8);
      }
    }

    // Rooftop track
    ctx.fillStyle = '#090d1f';
    ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(W, GROUND_Y);
    ctx.stroke();

    // Entities
    for (const e of state.entities2D) {
      if (e.kind === 'drone') {
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(e.x, e.y, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fda4af';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (e.kind === 'spike') {
        ctx.fillStyle = '#fb923c';
        ctx.beginPath();
        ctx.moveTo(e.x - 18, GROUND_Y);
        ctx.lineTo(e.x, GROUND_Y - 40);
        ctx.lineTo(e.x + 18, GROUND_Y);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(e.x, e.y, 13, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Player Samurai
    const p = state.player2D;
    if (state.invuln <= 0 || Math.floor(state.time * 20) % 2 === 0) {
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(p.x - 16, p.y - 52, 32, 52);
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(p.x - 18, p.y - 46, 36, 8);
    }

    if (state.slashTimer > 0) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(p.x + 28, p.y - 26, 68, -0.9, 0.9);
      ctx.stroke();
    }
  }

  function draw3D() {
    ctx.fillStyle = '#04030c';
    ctx.fillRect(0, 0, W, H);

    // 3D Neon Tunnel Ribs
    const offset = (state.time * 6) % 1;
    for (let i = 10; i >= 1; i--) {
      const z = i - offset;
      const p1 = project3D(-2.4, -1.3, z);
      const p2 = project3D(2.4, 1.3, z);
      const alpha = Math.max(0.08, 1 - z / 10);
      ctx.strokeStyle = `rgba(34, 211, 238, ${alpha * 0.65})`;
      ctx.lineWidth = 2;
      ctx.strokeRect(p1.x, p1.y, p2.x - p1.x, p2.y - p1.y);
    }

    // 3D Floor Lanes
    for (let l = -1.5; l <= 1.5; l += 1) {
      const near = project3D(l * 1.4, 1.0, 0.8);
      const far = project3D(l * 1.4, 1.0, 10.5);
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(near.x, near.y);
      ctx.lineTo(far.x, far.y);
      ctx.stroke();
    }

    // Z-sorted 3D entities
    const sorted = [...state.entities3D].sort((a, b) => b.z - a.z);
    for (const e of sorted) {
      const wx = (e.lane - 1) * 1.4;
      const p = project3D(wx, e.kind === 'wall3d' ? 0.55 : 0.3, e.z);
      const r = Math.max(8, p.scale * 0.28);
      if (e.kind === 'drone3d') {
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (e.kind === 'wall3d') {
        ctx.fillStyle = '#fb923c';
        ctx.fillRect(p.x - r * 1.2, p.y - r, r * 2.4, r * 2.2);
      } else {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Player in 3D foreground
    const pp = project3D(state.lane3DX, 0.72, 0.85);
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(pp.x, pp.y - 46);
    ctx.lineTo(pp.x - 32, pp.y + 26);
    ctx.lineTo(pp.x + 32, pp.y + 26);
    ctx.closePath();
    ctx.fill();

    if (state.slashTimer > 0) {
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(pp.x, pp.y - 24, 90, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  }

  function render() {
    ctx.save();
    if (state.shake > 0) {
      ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
    }

    if (state.mode === '3d') draw3D();
    else draw2D();

    for (const pt of state.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    if (state.morphFlash > 0) {
      ctx.fillStyle = `rgba(34, 211, 238, ${state.morphFlash * 0.55})`;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      e.preventDefault();
      if (state.mode === '2d') doJump();
      else doSlash();
    } else if (e.code === 'KeyF' || e.code === 'Enter') {
      doSlash();
    } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      doLane(-1);
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      if (state.mode === '3d') doLane(1);
      else doSlash();
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (!state.running) return;
    const rect = canvas.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    if (state.mode === '3d') {
      if (rx < 0.33) doLane(-1);
      else if (rx > 0.66) doLane(1);
      else doSlash();
    } else {
      if (rx < 0.5) doJump();
      else doSlash();
    }
  });

  ui.startBtn.addEventListener('click', resetGame);
  document.getElementById('leftBtn').addEventListener('click', () => doLane(-1));
  document.getElementById('rightBtn').addEventListener('click', () => (state.mode === '3d' ? doLane(1) : doSlash()));
  document.getElementById('jumpBtn').addEventListener('click', doJump);
  document.getElementById('slashBtn').addEventListener('click', doSlash);
  document.getElementById('pauseBtn').addEventListener('click', () => {
    if (state.running) state.paused = !state.paused;
  });

  render();
  requestAnimationFrame(loop);
})();
