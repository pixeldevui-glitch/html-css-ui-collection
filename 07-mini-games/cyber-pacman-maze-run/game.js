(() => {
  'use strict';
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const GRID = 15;
  const CELL = canvas.width / GRID; // 40

  // 1 = wall, 0 = pellet, 2 = power orb, 3 = empty
  const BASE_MAP = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,0,0,0,0,0,1,0,0,0,0,0,2,1],
    [1,0,1,1,0,1,0,1,0,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,0,1,0,3,3,3,0,1,0,1,1,1],
    [1,0,0,0,1,0,3,3,3,0,1,0,0,0,1],
    [1,1,1,0,1,0,1,1,1,0,1,0,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,0,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,3,0,0,0,0,0,0,1],
    [1,0,1,1,0,1,0,1,0,1,0,1,1,0,1],
    [1,2,0,0,0,0,0,0,0,0,0,0,0,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ];

  const ui = {
    score: document.getElementById('scoreVal'),
    dot: document.getElementById('dotVal'),
    life: document.getElementById('lifeVal'),
    overlay: document.getElementById('overlay'),
    ovTitle: document.getElementById('ovTitle'),
    ovDesc: document.getElementById('ovDesc'),
    startBtn: document.getElementById('startBtn'),
  };

  let actx = null;
  function sfx(f, d = 0.07, t = 'sine') {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = t;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.05, actx.currentTime);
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
    lives: 3,
    frightTimer: 0,
    time: 0,
    map: [],
    player: { x: 7, y: 11, dx: 1, dy: 0, nextDx: 1, nextDy: 0 },
    ghosts: [],
    stepTimer: 0,
    ghostTimer: 0,
  };

  function resetPositions() {
    state.player = { x: 7, y: 11, dx: 1, dy: 0, nextDx: 1, nextDy: 0 };
    state.ghosts = [
      { x: 6, y: 6, dx: 1, dy: 0, color: '#f43f5e' },
      { x: 7, y: 6, dx: -1, dy: 0, color: '#38bdf8' },
      { x: 8, y: 6, dx: 0, dy: 1, color: '#fb923c' },
    ];
  }

  function resetMaze() {
    state.map = BASE_MAP.map((r) => [...r]);
    resetPositions();
  }

  function resetGame() {
    state.running = true;
    state.score = 0;
    state.lives = 3;
    state.frightTimer = 0;
    resetMaze();
    ui.overlay.classList.add('hidden');
    syncUI();
  }

  function dotsRemaining() {
    let c = 0;
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (state.map[y][x] === 0 || state.map[y][x] === 2) c++;
      }
    }
    return c;
  }

  function syncUI() {
    ui.score.textContent = String(state.score).padStart(4, '0');
    ui.dot.textContent = String(dotsRemaining()).padStart(2, '0');
    ui.life.textContent = '♥'.repeat(Math.max(0, state.lives)) || '0';
  }

  function canWalk(x, y) {
    return x >= 0 && x < GRID && y >= 0 && y < GRID && state.map[y][x] !== 1;
  }

  function stepPlayer() {
    const p = state.player;
    if (canWalk(p.x + p.nextDx, p.y + p.nextDy)) {
      p.dx = p.nextDx;
      p.dy = p.nextDy;
    }
    if (canWalk(p.x + p.dx, p.y + p.dy)) {
      p.x += p.dx;
      p.y += p.dy;
    }
    const tile = state.map[p.y][p.x];
    if (tile === 0) {
      state.map[p.y][p.x] = 3;
      state.score += 10;
      sfx(540, 0.04);
    } else if (tile === 2) {
      state.map[p.y][p.x] = 3;
      state.score += 50;
      state.frightTimer = 7.0;
      sfx(860, 0.14, 'triangle');
    }

    if (dotsRemaining() === 0) {
      state.score += 500;
      resetMaze();
      sfx(1020, 0.2);
    }
  }

  function stepGhosts() {
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const g of state.ghosts) {
      const options = dirs.filter(([dx, dy]) => canWalk(g.x + dx, g.y + dy) && !(dx === -g.dx && dy === -g.dy));
      const choices = options.length > 0 ? options : dirs.filter(([dx, dy]) => canWalk(g.x + dx, g.y + dy));
      if (choices.length > 0) {
        // Simple smart bias toward or away from player
        choices.sort((a, b) => {
          const da = Math.hypot(g.x + a[0] - state.player.x, g.y + a[1] - state.player.y);
          const db = Math.hypot(g.x + b[0] - state.player.x, g.y + b[1] - state.player.y);
          return state.frightTimer > 0 ? db - da : da - db;
        });
        const pick = Math.random() < 0.7 ? choices[0] : choices[Math.floor(Math.random() * choices.length)];
        g.dx = pick[0];
        g.dy = pick[1];
        g.x += g.dx;
        g.y += g.dy;
      }
    }
  }

  function checkCollisions() {
    for (const g of state.ghosts) {
      if (g.x === state.player.x && g.y === state.player.y) {
        if (state.frightTimer > 0) {
          state.score += 200;
          g.x = 7;
          g.y = 6;
          sfx(940, 0.12);
        } else {
          state.lives -= 1;
          sfx(130, 0.25, 'sawtooth');
          if (state.lives <= 0) {
            state.running = false;
            ui.ovTitle.textContent = 'CAUGHT IN MAZE!';
            ui.ovDesc.textContent = `Final Score: ${state.score}! Click Enter Maze to play again.`;
            ui.startBtn.textContent = 'PLAY AGAIN';
            ui.overlay.classList.remove('hidden');
            return;
          }
          resetPositions();
          return;
        }
      }
    }
  }

  function update(dt) {
    if (!state.running) return;
    state.time += dt;
    if (state.frightTimer > 0) state.frightTimer = Math.max(0, state.frightTimer - dt);

    state.stepTimer += dt;
    if (state.stepTimer >= 0.16) {
      state.stepTimer = 0;
      stepPlayer();
      checkCollisions();
    }

    state.ghostTimer += dt;
    if (state.ghostTimer >= (state.frightTimer > 0 ? 0.28 : 0.22)) {
      state.ghostTimer = 0;
      stepGhosts();
      checkCollisions();
    }
    syncUI();
  }

  function render() {
    ctx.fillStyle = '#04060e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        const t = state.map[y][x];
        const cx = (x + 0.5) * CELL;
        const cy = (y + 0.5) * CELL;
        if (t === 1) {
          ctx.fillStyle = '#1e3a8a';
          ctx.fillRect(x * CELL + 2, y * CELL + 2, CELL - 4, CELL - 4);
          ctx.strokeStyle = '#3b82f6';
          ctx.lineWidth = 2;
          ctx.strokeRect(x * CELL + 2, y * CELL + 2, CELL - 4, CELL - 4);
        } else if (t === 0) {
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(cx, cy, 4, 0, Math.PI * 2);
          ctx.fill();
        } else if (t === 2) {
          ctx.fillStyle = '#22d3ee';
          ctx.beginPath();
          ctx.arc(cx, cy, 9 + Math.sin(state.time * 6) * 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Ghosts
    for (const g of state.ghosts) {
      const gx = (g.x + 0.5) * CELL;
      const gy = (g.y + 0.5) * CELL;
      ctx.fillStyle = state.frightTimer > 0 ? '#2563eb' : g.color;
      ctx.beginPath();
      ctx.arc(gx, gy - 2, 14, Math.PI, 0);
      ctx.lineTo(gx + 14, gy + 13);
      ctx.lineTo(gx - 14, gy + 13);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillRect(gx - 7, gy - 6, 4, 5);
      ctx.fillRect(gx + 3, gy - 6, 4, 5);
    }

    // Chomper
    const p = state.player;
    const px = (p.x + 0.5) * CELL;
    const py = (p.y + 0.5) * CELL;
    const facing = Math.atan2(p.dy, p.dx);
    const mouth = 0.25 + Math.abs(Math.sin(state.time * 12)) * 0.4;
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.arc(px, py, 15, facing + mouth, facing + Math.PI * 2 - mouth);
    ctx.closePath();
    ctx.fill();
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  const setDir = (dx, dy) => { state.player.nextDx = dx; state.player.nextDy = dy; };
  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') setDir(-1, 0);
    if (e.code === 'ArrowRight' || e.code === 'KeyD') setDir(1, 0);
    if (e.code === 'ArrowUp' || e.code === 'KeyW') setDir(0, -1);
    if (e.code === 'ArrowDown' || e.code === 'KeyS') setDir(0, 1);
  });
  document.getElementById('leftBtn').addEventListener('click', () => setDir(-1, 0));
  document.getElementById('rightBtn').addEventListener('click', () => setDir(1, 0));
  document.getElementById('upBtn').addEventListener('click', () => setDir(0, -1));
  document.getElementById('downBtn').addEventListener('click', () => setDir(0, 1));
  ui.startBtn.addEventListener('click', resetGame);

  resetMaze();
  requestAnimationFrame(loop);
})();
