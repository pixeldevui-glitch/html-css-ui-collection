(() => {
  'use strict';
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const SCALE = 4;
  const GW = Math.floor(canvas.width / SCALE); // 180
  const GH = Math.floor(canvas.height / SCALE); // 150

  // Element IDs
  const EMPTY = 0, SAND = 1, WATER = 2, STONE = 3, FIRE = 4, POWDER = 5, ACID = 6, LAVA = 7;
  const COLORS = {
    0: [8, 7, 11],
    1: [250, 204, 21],
    2: [56, 189, 248],
    3: [100, 116, 139],
    4: [251, 113, 133],
    5: [168, 85, 247],
    6: [74, 222, 128],
    7: [249, 115, 22],
  };

  const grid = new Uint8Array(GW * GH);
  const life = new Uint8Array(GW * GH);
  const imgData = ctx.createImageData(GW, GH);
  const offCanvas = document.createElement('canvas');
  offCanvas.width = GW;
  offCanvas.height = GH;
  const offCtx = offCanvas.getContext('2d');

  const ui = {
    goal: document.getElementById('goalVal'),
    count: document.getElementById('countVal'),
    overlay: document.getElementById('overlay'),
    startBtn: document.getElementById('startBtn'),
  };

  const VESSEL = { x1: 120, x2: 162, y1: 118, y2: 145 };
  let activeMat = SAND;
  let drawing = false;
  let pointerPos = { gx: 45, gy: 20 };
  let running = false;

  const idx = (x, y) => y * GW + x;
  const inBounds = (x, y) => x >= 0 && x < GW && y >= 0 && y < GH;

  function setCell(x, y, mat) {
    if (!inBounds(x, y)) return;
    const i = idx(x, y);
    grid[i] = mat;
    life[i] = mat === FIRE ? 18 + Math.floor(Math.random() * 20) : 0;
  }

  function buildArenaPreset() {
    grid.fill(EMPTY);
    life.fill(0);
    // Stone funnel ramp + Goal vessel walls
    for (let x = 20; x < 95; x++) {
      const y = 48 + Math.floor((x - 20) * 0.42);
      setCell(x, y, STONE);
      setCell(x, y + 1, STONE);
    }
    for (let y = VESSEL.y1; y <= VESSEL.y2; y++) {
      setCell(VESSEL.x1, y, STONE);
      setCell(VESSEL.x2, y, STONE);
    }
    for (let x = VESSEL.x1; x <= VESSEL.x2; x++) {
      setCell(x, VESSEL.y2, STONE);
    }
    // Starter trickle of sand
    for (let x = 32; x < 54; x++) {
      for (let y = 14; y < 28; y++) {
        setCell(x, y, SAND);
      }
    }
  }

  function paintBrush(gx, gy) {
    const r = activeMat === STONE ? 2 : 3;
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy <= r * r) {
          if (activeMat === STONE || grid[idx(gx + dx, gy + dy)] === EMPTY) {
            setCell(gx + dx, gy + dy, activeMat);
          }
        }
      }
    }
  }

  function swap(i1, i2) {
    const t = grid[i1]; grid[i1] = grid[i2]; grid[i2] = t;
    const l = life[i1]; life[i1] = life[i2]; life[i2] = l;
  }

  function stepSimulation() {
    // Auto-drip a little sand from top emitter if active
    if (running && Math.random() < 0.45) {
      setCell(35 + Math.floor(Math.random() * 14), 6, SAND);
    }

    for (let y = GH - 2; y >= 0; y--) {
      const leftToRight = (y & 1) === 0;
      for (let step = 0; step < GW; step++) {
        const x = leftToRight ? step : GW - 1 - step;
        const i = idx(x, y);
        const m = grid[i];
        if (m === EMPTY || m === STONE) continue;

        if (m === FIRE) {
          if (life[i] <= 1) { grid[i] = EMPTY; continue; }
          life[i] -= 1;
          // Ignite gunpowder nearby
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (inBounds(x + dx, y + dy) && grid[idx(x + dx, y + dy)] === POWDER) {
                for (let ey = -4; ey <= 4; ey++) {
                  for (let ex = -4; ex <= 4; ex++) {
                    if (ex * ex + ey * ey <= 16 && inBounds(x + ex, y + ey)) {
                      if (grid[idx(x + ex, y + ey)] !== STONE) setCell(x + ex, y + ey, FIRE);
                    }
                  }
                }
              }
            }
          }
          const nx = x + Math.floor(Math.random() * 3) - 1;
          const ny = y - 1;
          if (inBounds(nx, ny) && grid[idx(nx, ny)] === EMPTY) swap(i, idx(nx, ny));
          continue;
        }

        if (m === ACID) {
          const below = idx(x, y + 1);
          if (grid[below] !== EMPTY && grid[below] !== ACID && Math.random() < 0.25) {
            grid[below] = EMPTY;
            grid[i] = EMPTY;
            continue;
          }
        }

        if (m === LAVA) {
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (inBounds(x + dx, y + dy) && grid[idx(x + dx, y + dy)] === WATER) {
                setCell(x + dx, y + dy, STONE);
                setCell(x, y, STONE);
              }
            }
          }
        }

        const below = idx(x, y + 1);
        const bMat = grid[below];
        if (bMat === EMPTY || ((m === SAND || m === POWDER) && bMat === WATER)) {
          swap(i, below);
        } else {
          const dir = Math.random() < 0.5 ? -1 : 1;
          if (inBounds(x + dir, y + 1) && grid[idx(x + dir, y + 1)] === EMPTY) {
            swap(i, idx(x + dir, y + 1));
          } else if (inBounds(x - dir, y + 1) && grid[idx(x - dir, y + 1)] === EMPTY) {
            swap(i, idx(x - dir, y + 1));
          } else if (m === WATER || m === ACID || m === LAVA) {
            if (inBounds(x + dir, y) && grid[idx(x + dir, y)] === EMPTY) {
              swap(i, idx(x + dir, y));
            } else if (inBounds(x - dir, y) && grid[idx(x - dir, y)] === EMPTY) {
              swap(i, idx(x - dir, y));
            }
          }
        }
      }
    }
  }

  function render() {
    let total = 0;
    let vesselSand = 0;
    const d = imgData.data;
    for (let y = 0; y < GH; y++) {
      for (let x = 0; x < GW; x++) {
        const i = idx(x, y);
        const m = grid[i];
        if (m !== EMPTY && m !== STONE) total++;
        if (m === SAND && x > VESSEL.x1 && x < VESSEL.x2 && y >= VESSEL.y1 && y < VESSEL.y2) {
          vesselSand++;
        }
        const c = COLORS[m] || COLORS[0];
        const p = i * 4;
        d[p] = c[0];
        d[p + 1] = c[1];
        d[p + 2] = c[2];
        d[p + 3] = 255;
      }
    }
    offCtx.putImageData(imgData, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(offCanvas, 0, 0, canvas.width, canvas.height);

    // Vessel goal highlight
    ctx.strokeStyle = vesselSand >= 120 ? '#34d399' : '#facc15';
    ctx.lineWidth = 2;
    ctx.strokeRect(
      VESSEL.x1 * SCALE,
      VESSEL.y1 * SCALE,
      (VESSEL.x2 - VESSEL.x1 + 1) * SCALE,
      (VESSEL.y2 - VESSEL.y1 + 1) * SCALE
    );

    ui.goal.textContent = `${vesselSand} / 120`;
    ui.count.textContent = total;
  }

  function loop() {
    if (running) {
      if (drawing) paintBrush(pointerPos.gx, pointerPos.gy);
      stepSimulation();
    }
    render();
    requestAnimationFrame(loop);
  }

  function updatePointer(e) {
    const r = canvas.getBoundingClientRect();
    pointerPos.gx = Math.max(0, Math.min(GW - 1, Math.floor(((e.clientX - r.left) / r.width) * GW)));
    pointerPos.gy = Math.max(0, Math.min(GH - 1, Math.floor(((e.clientY - r.top) / r.height) * GH)));
  }

  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    updatePointer(e);
    if (running) paintBrush(pointerPos.gx, pointerPos.gy);
  });
  canvas.addEventListener('pointermove', updatePointer);
  window.addEventListener('pointerup', () => (drawing = false));

  document.querySelectorAll('.mat[data-mat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mat[data-mat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeMat = Number(btn.dataset.mat);
    });
  });

  document.getElementById('clearBtn').addEventListener('click', buildArenaPreset);
  ui.startBtn.addEventListener('click', () => {
    running = true;
    ui.overlay.classList.add('hidden');
  });

  buildArenaPreset();
  render();
  requestAnimationFrame(loop);
})();
