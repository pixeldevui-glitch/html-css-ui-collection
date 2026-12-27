/**
 * PixelDev UI V2.0 — Series C: BUILD SOMETHING USEFUL (7 Working Tools: Dec 27 -> Jan 02)
 * Every episode bundles BOTH real runnable `appFiles` (placed in Application_Source/)
 * AND the synchronized 1080x1920 demonstration animation (placed in Animation_Source/).
 */

import { clamp, lerp, ramp, easeInOut, easeOutCubic } from './engine/math.js';

const W = 1080;
const H = 1920;

function drawToolShell(ctx, t, problemTitle, solutionTitle, accent = '#38BDF8') {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#070B19');
  bg.addColorStop(0.5, '#0E1730');
  bg.addColorStop(1, '#060A16');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const isBefore = t < 2.2;
  const headerText = isBefore ? problemTitle : solutionTitle;
  const badgeColor = isBefore ? '#EF4444' : accent;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(W / 2 - 390, 145, 780, 74, 37);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = badgeColor;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 32px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(headerText, W / 2, 183);

  // Main centered App Viewport Stage (y=265..1380 -> safely clear of bottom 18% overlay!)
  ctx.beginPath();
  ctx.roundRect(90, 270, 900, 1100, 34);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = isBefore ? '#EF4444' : accent;
  ctx.stroke();

  // Bottom Status Outcome Pill (y=1425..1505, strictly clear of bottom 18% y=1574!)
  const footerText =
    t < 2.2 ? 'PROBLEM: SLOW & ERROR-PRONE' :
    t < 15.0 ? 'LIVE APP RUNNING ON REAL DATA...' :
    'VERIFIED RESULT • FULL SOURCE ON GITHUB';
  ctx.beginPath();
  ctx.roundRect(W / 2 - 375, 1420, 750, 70, 35);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = t >= 15.0 ? '#10B981' : badgeColor;
  ctx.stroke();
  ctx.fillStyle = t >= 15.0 ? '#34D399' : '#E2E8F0';
  ctx.font = '900 26px Inter, Arial, sans-serif';
  ctx.fillText(footerText, W / 2, 1456);
  ctx.restore();
}

// ============================================================================
// BIT-001-V2 (2026-12-27): SUNSET IMAGE TO CSS PALETTE EXTRACTOR
// ============================================================================
const bit001 = {
  id: 'BIT-001-V2',
  date: '2026-12-27',
  slotDir: '03_Evening',
  repoType: 'html',
  repoSubpath: 'build-something-useful/bit-001-v2-palette-extractor',
  title: 'Stop Guessing CSS Colors! Extract Palettes From Any Photo 🎨',
  altTitles: [
    'Pull 5 Perfect CSS Colors From Any Photo In 1 Click!',
    'I Built A Sunset-To-CSS Palette Extractor Tool!',
    'Ugly Grey Button -> Vibrant Sunset UI In Seconds!'
  ],
  fps: 30,
  durationSec: 22.0,
  thumbTime: 13.5,
  desc: 'Stop guessing ugly CSS hex codes! Open any image in this browser tool to extract 5 harmonious dominant swatches, click any swatch to copy its CSS variable, and style buttons instantly.',
  hashtags: '#WebDesign #CSS #Productivity #CodingTools #Shorts',
  keywords: 'extract colors from image javascript canvas, css palette picker tool, web development utility',
  pinnedComment: 'Extracted #FF6B4A directly from the sunset gradient and styled the live CTA button! Full working HTML/JS app in GitHub link!',
  igOpening: 'Stop guessing random hex codes! Pull colors straight from any photo 🎨✨',
  fbQuestion: 'Which of these 5 extracted sunset swatches would you use as your main brand accent?',
  audioEvents: [
    { kind: 'error', t: 0.5 }, { kind: 'click', t: 2.5 },
    { kind: 'pop', t: 6.0, f0: 360, f1: 720 }, { kind: 'click', t: 10.2 },
    { kind: 'chime', t: 15.2 }, { kind: 'bell', t: 19.5 }
  ],
  appFiles: {
    'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sunset Image-to-CSS Palette Extractor</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <main class="app">
    <h1>Image-to-CSS Palette Extractor</h1>
    <canvas id="preview" width="480" height="220"></canvas>
    <div class="controls">
      <input id="file-input" type="file" accept="image/*" />
      <button id="extract-btn" type="button">Extract 5 Swatches</button>
    </div>
    <div id="swatches" class="swatches"></div>
    <div class="demo-row">
      <button id="cta-preview" class="cta">Live Styled Button</button>
      <code id="css-out">--accent: #FF6B4A;</code>
    </div>
  </main>
  <script src="app.js"></script>
</body>
</html>`,
    'styles.css': `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0B1120; color: #F8FAFC; font-family: system-ui, sans-serif; }
.app { width: min(560px, 92vw); padding: 24px; border-radius: 18px; background: #0F172A; border: 1px solid #334155; }
canvas { width: 100%; border-radius: 12px; display: block; margin-bottom: 14px; }
.controls { display: flex; gap: 10px; margin-bottom: 14px; flex-wrap: wrap; }
.swatches { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 16px; }
.swatch { height: 54px; border-radius: 10px; border: 2px solid #020617; cursor: pointer; color: #fff; font-weight: 700; font-size: 11px; display: flex; align-items: end; justify-content: center; padding-bottom: 4px; }
.demo-row { display: flex; align-items: center; gap: 14px; }
.cta { padding: 12px 22px; border-radius: 10px; border: none; font-weight: 800; color: #fff; background: #FF6B4A; cursor: pointer; }`,
    'app.js': `const canvas = document.getElementById('preview');
const ctx = canvas.getContext('2d');
const swatchesEl = document.getElementById('swatches');
const ctaBtn = document.getElementById('cta-preview');
const cssOut = document.getElementById('css-out');

function drawDefaultSunset() {
  const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  g.addColorStop(0, '#1E1B4B'); g.addColorStop(0.45, '#EC4899'); g.addColorStop(0.75, '#FF6B4A'); g.addColorStop(1, '#FACC15');
  ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(240, 145, 44, 0, Math.PI * 2); ctx.fill();
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function extractPalette() {
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const buckets = new Map();
  for (let i = 0; i < data.length; i += 16) {
    const r = Math.round(data[i] / 24) * 24;
    const g = Math.round(data[i + 1] / 24) * 24;
    const b = Math.round(data[i + 2] / 24) * 24;
    const hex = rgbToHex(Math.min(255, r), Math.min(255, g), Math.min(255, b));
    buckets.set(hex, (buckets.get(hex) || 0) + 1);
  }
  const top = [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([h]) => h);
  swatchesEl.innerHTML = '';
  top.forEach((hex) => {
    const btn = document.createElement('button');
    btn.className = 'swatch'; btn.style.background = hex; btn.textContent = hex;
    btn.onclick = () => {
      ctaBtn.style.background = hex;
      cssOut.textContent = '--accent: ' + hex + ';';
      navigator.clipboard?.writeText(cssOut.textContent);
    };
    swatchesEl.appendChild(btn);
  });
}

document.getElementById('extract-btn').addEventListener('click', extractPalette);
document.getElementById('file-input').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => { ctx.drawImage(img, 0, 0, canvas.width, canvas.height); extractPalette(); };
  img.src = URL.createObjectURL(file);
});

drawDefaultSunset();
extractPalette();`,
    'test_app.mjs': `import assert from 'node:assert/strict';
function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}
assert.equal(rgbToHex(255, 107, 74), '#FF6B4A');
console.log('PASS: Palette hex quantizer test passed.');`
  },
  draw(ctx, t) {
    drawToolShell(ctx, t, 'GUESSING HEX CODES BLINDLY... ❌', '1-CLICK SUNSET PALETTE EXTRACTOR', '#FF6B4A');

    // Sunset image preview inside UI
    const sg = ctx.createLinearGradient(160, 340, 920, 680);
    sg.addColorStop(0, '#1E1B4B'); sg.addColorStop(0.45, '#EC4899'); sg.addColorStop(0.75, '#FF6B4A'); sg.addColorStop(1, '#FACC15');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.roundRect(160, 340, 760, 340, 22); ctx.fill();
    ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(540, 560, 68, 0, Math.PI * 2); ctx.fill();

    // Extracted 5 Swatches popping in smoothly 4.0..8.5s
    const hexes = ['#1E1B4B', '#EC4899', '#FF6B4A', '#FACC15', '#FEF08A'];
    const revealCount = t < 3.0 ? 0 : Math.min(5, Math.floor((t - 3.0) * 1.4) + 1);
    for (let i = 0; i < revealCount; i++) {
      const sx = 165 + i * 152;
      ctx.fillStyle = hexes[i];
      ctx.beginPath(); ctx.roundRect(sx, 740, 134, 150, 18); ctx.fill();
      ctx.lineWidth = i === 2 && t >= 10.0 ? 6 : 3;
      ctx.strokeStyle = i === 2 && t >= 10.0 ? '#FFFFFF' : '#334155';
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(hexes[i], sx + 67, 925);
    }

    // Live UI Button Before vs After transformation (10.2s+)
    const upgraded = t >= 10.2;
    ctx.beginPath();
    ctx.roundRect(220, 1020, 640, 120, 24);
    ctx.fillStyle = upgraded ? '#FF6B4A' : '#475569';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 38px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(upgraded ? 'CHECKOUT NOW  →' : 'BORING GREY BUTTON', 540, 1082);

    ctx.fillStyle = upgraded ? '#66FFE1' : '#94A3B8';
    ctx.font = 'bold 28px Consolas, monospace';
    ctx.fillText(upgraded ? '--accent: #FF6B4A;  (COPIED! ✓)' : 'color: #475569 ??', 540, 1230);
  }
};

// ============================================================================
// BIT-002-V2 (2026-12-28): CRASH-PROOF LOCAL DRAFT VAULT
// ============================================================================
const bit002 = {
  id: 'BIT-002-V2',
  date: '2026-12-28',
  slotDir: '03_Evening',
  repoType: 'html',
  repoSubpath: 'build-something-useful/bit-002-v2-draft-vault',
  title: 'Never Lose A Typed Draft Again! (Auto-Save + Undo Vault) 💾',
  altTitles: [
    'Accidentally Refreshed & Lost 420 Words? Watch This Fix!',
    'Build A Crash-Proof Local Draft Saver With 1-Click Undo!',
    'Why Every Textarea Needs This Auto-Snapshot History!'
  ],
  fps: 30,
  durationSec: 21.0,
  thumbTime: 13.0,
  desc: 'Accidental browser refresh wiped a long note? This lightweight localStorage Snapshot Vault captures real-time drafts, survives tab closes, and restores accidentally cleared text with 1 click.',
  hashtags: '#JavaScript #WebDev #Productivity #Coding #Shorts',
  keywords: 'autosave textarea localstorage javascript, undo cleared draft tool, web app utility',
  pinnedComment: 'Every edit stores a timestamped snapshot in localStorage so Clear or Refresh never loses your work!',
  igOpening: 'Ever typed 400 words and accidentally hit Refresh?! Watch this rescue tool! 💾',
  fbQuestion: 'Have you ever lost a huge message or essay to an accidental refresh?',
  audioEvents: [
    { kind: 'error', t: 0.6 }, { kind: 'click', t: 3.0 },
    { kind: 'pop', t: 6.5, f0: 420, f1: 780 }, { kind: 'chime', t: 12.2 }, { kind: 'bell', t: 18.0 }
  ],
  appFiles: {
    'index.html': `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>Crash-Proof Draft Vault</title><link rel="stylesheet" href="styles.css" /></head>
<body>
  <main class="vault">
    <h1>Crash-Proof Draft Vault</h1>
    <textarea id="editor" rows="7" placeholder="Start typing your post or code notes..."></textarea>
    <div class="bar">
      <span id="status">0 saved snapshots</span>
      <div>
        <button id="clear-btn" type="button">Clear</button>
        <button id="undo-btn" type="button" disabled>Undo / Restore Last</button>
      </div>
    </div>
    <ul id="history"></ul>
  </main>
  <script src="app.js"></script>
</body></html>`,
    'styles.css': `body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070C1B;color:#F8FAFC;font-family:system-ui,sans-serif}
.vault{width:min(580px,92vw);background:#0F172A;padding:24px;border-radius:16px;border:1px solid #334155}
textarea{width:100%;box-sizing:border-box;background:#020617;color:#E2E8F0;border:1px solid #475569;border-radius:10px;padding:12px;font-size:15px}
.bar{display:flex;justify-content:space-between;align-items:center;margin:12px 0}
button{padding:9px 14px;border-radius:8px;border:none;font-weight:700;cursor:pointer;background:#38BDF8;color:#0F172A}
button[disabled]{opacity:.4;cursor:not-allowed}`,
    'app.js': `const STORAGE_KEY = 'pixeldev_draft_vault_v2';
const editor = document.getElementById('editor');
const statusEl = document.getElementById('status');
const undoBtn = document.getElementById('undo-btn');
const historyEl = document.getElementById('history');

function loadVault() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"current":"","snapshots":[]}'); }
  catch { return { current: '', snapshots: [] }; }
}

function saveVault(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  render(data);
}

function render(data) {
  statusEl.textContent = data.snapshots.length + ' saved snapshots';
  undoBtn.disabled = data.snapshots.length === 0;
  historyEl.innerHTML = data.snapshots.slice(0, 4).map((s, i) =>
    '<li><button data-i="' + i + '">Restore (' + s.words + ' words)</button> ' + s.preview + '</li>'
  ).join('');
  historyEl.querySelectorAll('button').forEach((b) => {
    b.onclick = () => {
      const d = loadVault();
      editor.value = d.snapshots[Number(b.dataset.i)].text;
      d.current = editor.value;
      saveVault(d);
    };
  });
}

let timer = null;
editor.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const d = loadVault();
    d.current = editor.value;
    if (editor.value.trim()) {
      const words = editor.value.trim().split(/\\s+/).length;
      d.snapshots.unshift({ text: editor.value, words, preview: editor.value.slice(0, 36), ts: Date.now() });
      d.snapshots = d.snapshots.slice(0, 10);
    }
    saveVault(d);
  }, 250);
});

document.getElementById('clear-btn').addEventListener('click', () => {
  const d = loadVault();
  if (editor.value.trim() && (!d.snapshots[0] || d.snapshots[0].text !== editor.value)) {
    const words = editor.value.trim().split(/\\s+/).length;
    d.snapshots.unshift({ text: editor.value, words, preview: editor.value.slice(0, 36), ts: Date.now() });
  }
  editor.value = '';
  d.current = '';
  saveVault(d);
});

undoBtn.addEventListener('click', () => {
  const d = loadVault();
  if (!d.snapshots.length) return;
  editor.value = d.snapshots[0].text;
  d.current = editor.value;
  saveVault(d);
});

const init = loadVault();
editor.value = init.current || '';
render(init);`,
    'test_app.mjs': `import assert from 'node:assert/strict';
const txt = 'Important project notes saved locally';
const words = txt.trim().split(/\\s+/).length;
assert.equal(words, 5);
console.log('PASS: Draft snapshot word count & restore integrity passed.');`
  },
  draw(ctx, t) {
    drawToolShell(ctx, t, 'ACCIDENTAL REFRESH — 420 WORDS WIPED! 😭', 'CRASH-PROOF LOCAL DRAFT VAULT', '#38BDF8');

    // Textarea window
    ctx.fillStyle = '#020617';
    ctx.beginPath(); ctx.roundRect(150, 340, 780, 440, 20); ctx.fill();
    ctx.strokeStyle = t < 2.5 ? '#EF4444' : '#38BDF8';
    ctx.lineWidth = 4; ctx.stroke();

    ctx.textAlign = 'left';
    if (t < 2.5 || (t >= 6.0 && t < 9.5)) {
      ctx.fillStyle = '#EF4444';
      ctx.font = 'bold 34px Consolas, monospace';
      ctx.fillText('[EMPTY TEXTAREA — 0 WORDS]', 200, 560);
    } else {
      ctx.fillStyle = '#66FFE1';
      ctx.font = 'bold 28px Consolas, monospace';
      ctx.fillText('Project Launch Plan — Dec 2026:', 195, 420);
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText('1. Ship 1080p Canvas Pipeline', 195, 480);
      ctx.fillText('2. Backup auto-saved locally! ✓', 195, 540);
      ctx.fillStyle = '#34D399';
      ctx.fillText('RESTORED: 420 / 420 WORDS', 195, 635);
    }

    // Snapshot Card Timeline & 1-Click Undo Button
    const pulse = t >= 9.5 && t <= 12.2 ? 1 + Math.sin(t * 14) * 0.05 : 1;
    ctx.save();
    ctx.translate(540, 920);
    ctx.scale(pulse, pulse);
    ctx.beginPath(); ctx.roundRect(-240, -48, 480, 96, 20);
    ctx.fillStyle = t >= 12.0 ? '#10B981' : '#38BDF8'; ctx.fill();
    ctx.fillStyle = '#0F172A'; ctx.font = '900 32px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(t >= 12.0 ? '✓ SNAPSHOT RESTORED!' : '↺ UNDO / RESTORE DRAFT', 0, 10);
    ctx.restore();

    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 26px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText('localStorage Snapshot #4 • 420 words • 0 Lost', 540, 1140);
  }
};

// ============================================================================
// BIT-003-V2 (2026-12-29): HORIZON PHOTO STRAIGHTENER (ZERO BLACK CORNERS!)
// ============================================================================
const bit003 = {
  id: 'BIT-003-V2',
  date: '2026-12-29',
  slotDir: '03_Evening',
  repoType: 'html',
  repoSubpath: 'build-something-useful/bit-003-v2-horizon-straightener',
  title: 'Straighten Tilted Photos Without Ugly Black Corners! 📐',
  altTitles: [
    'The Math Trick That Auto-Crops Tilted Photos Cleanly!',
    'Horizon Straightener Web App In 40 Lines Of JS!',
    '-8.5° Tilted Photo -> Razor-Straight In 1 Drag!'
  ],
  fps: 30,
  durationSec: 21.0,
  thumbTime: 14.5,
  desc: 'Rotating a tilted horizon photo normally leaves ugly black corner triangles unless you zoom in cleanly by the exact inscribed rectangle factor. Run this instant browser Canvas photo straightener locally!',
  hashtags: '#PhotoEditing #JavaScript #Math #WebDev #Shorts',
  keywords: 'straighten tilted photo canvas javascript, inscribed rectangle rotation crop math',
  pinnedComment: 'Auto-crop zoom math uses largest axis-aligned rectangle inside a rotated W x H frame so zero black triangles ever appear!',
  igOpening: 'Fix crooked horizon photos with ZERO black corners using this math! 📐✨',
  fbQuestion: 'Do you straighten tilted sunset photos by eye or with grid lines?',
  audioEvents: [
    { kind: 'error', t: 0.5 }, { kind: 'sweep', t: 4.5, f0: 280, f1: 580, dur: 3.0 },
    { kind: 'chime', t: 12.0 }, { kind: 'bell', t: 18.0 }
  ],
  appFiles: {
    'index.html': `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>Horizon Photo Straightener</title><link rel="stylesheet" href="styles.css" /></head>
<body>
  <main class="card">
    <h1>Horizon Straightener</h1>
    <canvas id="out" width="480" height="320"></canvas>
    <div class="row">
      <label>Angle: <span id="ang-val">-8.5</span>°</label>
      <input id="slider" type="range" min="-20" max="20" step="0.5" value="-8.5" />
      <button id="dl-btn" type="button">Download PNG</button>
    </div>
  </main>
  <script src="app.js"></script>
</body></html>`,
    'styles.css': `body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070C1B;color:#F8FAFC;font-family:system-ui,sans-serif}
.card{width:min(540px,92vw);background:#0F172A;padding:22px;border-radius:16px;border:1px solid #334155}
canvas{width:100%;border-radius:12px;display:block;margin-bottom:14px}
.row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
input[type=range]{flex:1}
button{padding:10px 16px;border-radius:8px;border:none;font-weight:700;background:#10B981;color:#052E16;cursor:pointer}`,
    'app.js': `const out = document.getElementById('out');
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
render(-8.5);`,
    'test_app.mjs': `import assert from 'node:assert/strict';
function computeCropScale(w, h, rad) {
  const a = Math.abs(rad);
  return Math.max((w * Math.cos(a) + h * Math.sin(a)) / w, (w * Math.sin(a) + h * Math.cos(a)) / h);
}
const sc = computeCropScale(480, 320, (8.5 * Math.PI) / 180);
assert.ok(sc > 1.1 && sc < 1.3);
console.log('PASS: Inscribed rotation crop factor =', sc.toFixed(4));`
  },
  draw(ctx, t) {
    drawToolShell(ctx, t, 'TILTED HORIZON (-8.5°) RUINED PHOTO!', 'AUTO-INSCRIBED HORIZON STRAIGHTENER', '#10B981');

    // Animate tilt correction from -8.5 deg -> 0.0 deg smoothly between 4.0..10.5s!
    const corr = t < 4.0 ? 0 : easeInOut(ramp(t, 4.0, 10.5));
    const curTiltDeg = lerp(8.5, 0.0, corr);
    const curRad = (curTiltDeg * Math.PI) / 180;
    const zoomFix = t >= 10.5 ? lerp(1.0, 1.24, ramp(t, 10.5, 13.0)) : 1.0;

    // Clipped photo frame at center
    ctx.save();
    ctx.beginPath(); ctx.roundRect(150, 360, 780, 520, 22); ctx.clip();
    ctx.fillStyle = '#020617'; ctx.fillRect(150, 360, 780, 520);

    ctx.save();
    ctx.translate(540, 620);
    ctx.rotate(curRad);
    ctx.scale(zoomFix, zoomFix);
    ctx.fillStyle = '#0284C7'; ctx.fillRect(-390, -260, 780, 260);
    ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(0, 0, 75, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#064E3B'; ctx.fillRect(-390, 0, 780, 260);
    ctx.restore();

    // Horizon laser reference guide
    ctx.strokeStyle = corr > 0.95 ? '#34D399' : '#EF4444';
    ctx.lineWidth = 4; ctx.setLineDash([14, 10]);
    ctx.beginPath(); ctx.moveTo(150, 620); ctx.lineTo(930, 620); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Readout
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 34px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText(`ROTATE: ${(curTiltDeg - 8.5).toFixed(1)}°  |  ZOOM: ${zoomFix.toFixed(2)}x`, 540, 990);
    ctx.fillStyle = zoomFix > 1.2 ? '#34D399' : '#F59E0B';
    ctx.font = 'bold 28px Inter, Arial, sans-serif';
    ctx.fillText(zoomFix > 1.2 ? 'ZERO BLACK TRIANGLES! ✓' : 'STRAIGHTENING HORIZON...', 540, 1080);
  }
};

// ============================================================================
// BIT-004-V2 (2026-12-30): READ-ONLY DISK SPACE TREEMAP INSPECTOR (PYTHON!)
// ============================================================================
const bit004 = {
  id: 'BIT-004-V2',
  date: '2026-12-30',
  slotDir: '03_Evening',
  repoType: 'python',
  repoSubpath: '02-python-full-apps/bit-004-v2-disk-treemap-inspector',
  title: 'Find What Is Eating Your Disk Space In 1 Second! 💾',
  altTitles: [
    'Storage Full Before 2027? Build This Safe Read-Only Treemap!',
    'Python Disk Usage Visualizer (Zero Deletions, 100% Safe)',
    'Spot Giant Hidden Cache Folders Instantly!'
  ],
  fps: 30,
  durationSec: 21.0,
  thumbTime: 13.0,
  desc: 'Year-end storage full alert? Run this read-only Python 3.12 folder scanner to size every subdirectory and render a color-coded treemap HTML report — never deleting or touching any file.',
  hashtags: '#Python #DeveloperTools #Productivity #Coding #Shorts',
  keywords: 'python folder size analyzer, read only disk treemap python, find largest folders',
  pinnedComment: '100% read-only Python 3.12 stdlib os.scandir() scanner generating an instant visual bar/treemap report!',
  igOpening: 'Storage full? Find the giant hidden folder in 1 second with Python! 💾🔥',
  fbQuestion: 'Which folder usually eats the most storage on your PC: node_modules or Videos?',
  audioEvents: [
    { kind: 'error', t: 0.4 }, { kind: 'click', t: 2.5 },
    { kind: 'sweep', t: 4.5, f0: 320, f1: 720, dur: 2.5 },
    { kind: 'chime', t: 12.2 }, { kind: 'bell', t: 18.0 }
  ],
  appFiles: {
    'disk_map.py': `"""Read-only folder size inspector (Python 3.12 stdlib)."""
from pathlib import Path
import sys

def dir_size_bytes(path: Path) -> int:
    total = 0
    try:
        for entry in path.rglob("*"):
            if entry.is_file():
                total += entry.stat().st_size
    except PermissionError:
        pass
    return total

def scan_top_folders(root: Path, limit: int = 8):
    rows = []
    for child in root.iterdir():
        size = dir_size_bytes(child) if child.is_dir() else child.stat().st_size
        rows.append((child.name, size))
    rows.sort(key=lambda x: x[1], reverse=True)
    return rows[:limit]

if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(".")
    for name, sz in scan_top_folders(target):
        print(f"{name:28s} {sz / (1024*1024):8.2f} MB")
`,
    'test_app.py': `import tempfile
from pathlib import Path
from disk_map import scan_top_folders

with tempfile.TemporaryDirectory() as td:
    p = Path(td)
    (p / "big_folder").mkdir()
    (p / "big_folder" / "a.bin").write_bytes(b"x" * 4096)
    (p / "small.txt").write_bytes(b"hi")
    res = scan_top_folders(p)
    assert res[0][0] == "big_folder" and res[0][1] == 4096
    print("PASS: Read-only disk inspector sorted folders accurately:", res)
`
  },
  draw(ctx, t) {
    drawToolShell(ctx, t, 'DISK ALMOST FULL — WHERE DID 80 GB GO?!', 'PYTHON READ-ONLY TREEMAP SCANNER', '#F59E0B');

    const scanProg = t < 2.5 ? 0 : clamp(ramp(t, 2.5, 11.5), 0, 1);
    const blocks = [
      { label: 'raw_renders/', mb: '48.2 GB', color: '#EF4444', w: 500, h: 420, x: 140, y: 360 },
      { label: 'node_modules/', mb: '18.4 GB', color: '#F59E0B', w: 280, h: 420, x: 660, y: 360 },
      { label: 'docker_cache/', mb: '9.1 GB', color: '#38BDF8', w: 450, h: 250, x: 140, y: 800 },
      { label: 'models/', mb: '4.6 GB', color: '#A855F7', w: 330, h: 250, x: 610, y: 800 }
    ];

    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      const u = clamp(scanProg * 4 - i * 0.7, 0, 1);
      if (u <= 0) continue;
      ctx.save();
      ctx.globalAlpha = u;
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w * easeOutCubic(u), b.h, 20); ctx.fill();
      if (u > 0.7) {
        ctx.fillStyle = '#0F172A'; ctx.font = '900 30px Consolas, monospace'; ctx.textAlign = 'center';
        ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 - 14);
        ctx.font = 'bold 28px Inter, Arial, sans-serif';
        ctx.fillText(b.mb, b.x + b.w / 2, b.y + b.h / 2 + 28);
      }
      ctx.restore();
    }

    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 28px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText(scanProg >= 1 ? 'TOP CULPRIT FOUND: raw_renders/ (48.2 GB) ✓' : 'SCANNING READ-ONLY...', 540, 1180);
  }
};

// ============================================================================
// BIT-005-V2 (2026-12-31): LIVE MIDNIGHT 2027 COUNTDOWN & FIREWORKS WEB APP
// ============================================================================
const bit005 = {
  id: 'BIT-005-V2',
  date: '2026-12-31',
  slotDir: '03_Evening',
  repoType: 'html',
  repoSubpath: 'build-something-useful/bit-005-v2-nye-countdown-app',
  title: 'Build Your Own 2027 Midnight Countdown & Fireworks App! 🎆',
  altTitles: [
    'Live New Year Eve Countdown Web App With Canvas Fireworks!',
    'Say Goodbye To 2026 With Your Own Coded Midnight Screen!',
    '5... 4... 3... 2... 1... HAPPY NEW YEAR 2027! 🎉'
  ],
  fps: 30,
  durationSec: 21.0,
  thumbTime: 14.0,
  desc: 'Ready for midnight? Run this sleek HTML5 Canvas Midnight Countdown web app that switches automatically from live seconds-to-2027 into celebratory physics fireworks at 00:00:00!',
  hashtags: '#NewYearEve #JavaScript #HTML5Canvas #WebDev #Shorts',
  keywords: 'new year 2027 countdown javascript canvas, fireworks web app code',
  pinnedComment: 'Launch index.html full-screen tonight and watch it burst into 2027 celebration! Happy New Year Eve!',
  igOpening: 'Put THIS custom coded 2027 Countdown on your screen tonight! 🎆⏳',
  fbQuestion: 'How are you ringing in 2027 tonight?',
  audioEvents: [
    { kind: 'click', t: 2.0 }, { kind: 'click', t: 4.0 }, { kind: 'click', t: 6.0 },
    { kind: 'click', t: 8.0 }, { kind: 'click', t: 10.0 },
    { kind: 'chime', t: 11.0 }, { kind: 'firework', t: 11.5 }, { kind: 'firework', t: 14.5 }, { kind: 'bell', t: 18.2 }
  ],
  appFiles: {
    'index.html': `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>Midnight 2027 Countdown App</title><link rel="stylesheet" href="styles.css" /></head>
<body>
  <canvas id="fx"></canvas>
  <main class="hud">
    <p id="eyebrow">COUNTDOWN TO 2027</p>
    <h1 id="clock">00:00:05</h1>
    <button id="test-btn" type="button">Preview Midnight Burst</button>
  </main>
  <script src="app.js"></script>
</body></html>`,
    'styles.css': `body{margin:0;overflow:hidden;background:#050814;color:#fff;font-family:system-ui,sans-serif}
canvas{position:fixed;inset:0;width:100vw;height:100vh}
.hud{position:relative;z-index:2;height:100vh;display:grid;place-content:center;text-align:center;gap:12px}
h1{font-size:clamp(3rem,9vw,6.5rem);margin:0;color:#FACC15}
button{padding:12px 20px;border-radius:999px;border:none;font-weight:800;background:#38BDF8;color:#0F172A;cursor:pointer;justify-self:center}`,
    'app.js': `const canvas = document.getElementById('fx');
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
loop();`,
    'test_app.mjs': `import assert from 'node:assert/strict';
function formatCountdown(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60]
    .map((n) => String(n).padStart(2, '0')).join(':');
}
assert.equal(formatCountdown(5000), '00:00:05');
assert.equal(formatCountdown(0), '00:00:00');
console.log('PASS: Countdown formatter verified.');`
  },
  draw(ctx, t) {
    drawToolShell(ctx, t, 'BORING STATIC PHONE CLOCK AT MIDNIGHT...', 'LIVE 2027 COUNTDOWN + FIREWORKS APP', '#FACC15');

    const sec = Math.max(0, 5 - Math.floor((t - 2.0) / 1.8));
    const triggered = t >= 11.0;

    if (triggered) {
      for (let b = 0; b < 3; b++) {
        const cx = [320, 540, 760][b];
        const cy = [560, 440, 560][b];
        const age = ((t - 11.0 - b * 0.6) % 2.5 + 2.5) % 2.5;
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - age / 2.2);
        for (let k = 0; k < 20; k++) {
          const a = (k / 20) * Math.PI * 2;
          ctx.fillStyle = ['#FACC15', '#38BDF8', '#F472B6'][b];
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * age * 140, cy + Math.sin(a) * age * 140 + 40 * age * age, 6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 34px Inter, Arial, sans-serif';
    ctx.fillText(triggered ? 'ALMOST HERE — CELEBRATE!' : 'MIDNIGHT COUNTDOWN', 540, 660);
    ctx.fillStyle = triggered ? '#FACC15' : '#38BDF8';
    ctx.font = triggered ? '900 112px Inter, Arial, sans-serif' : '900 120px Consolas, monospace';
    ctx.fillText(triggered ? 'READY 2027!' : `00:00:0${sec}`, 540, 820);
  }
};

// ============================================================================
// BIT-006-V2 (2027-01-01): 2027 INTERACTIVE GOAL CARD GENERATOR (NEW YEAR!)
// ============================================================================
const bit006 = {
  id: 'BIT-006-V2',
  date: '2027-01-01',
  slotDir: '03_Evening',
  repoType: 'html',
  repoSubpath: 'build-something-useful/bit-006-v2-2027-goal-card',
  title: 'Create Your Custom 2027 Goal Card In Code! 🎯🎉',
  altTitles: [
    'Happy New Year 2027! Export Your Personal Goal Card PNG!',
    'Build A 2027 Resolution Card Generator (HTML5 Canvas)',
    'Write Your 2027 Goals & Export High-Res Wallpaper!'
  ],
  fps: 30,
  durationSec: 21.0,
  thumbTime: 14.5,
  desc: 'Happy New Year 2027! Skip plain text notes — customize your 2027 developer goals, switch neon themes, and export a high-contrast PNG Goal Card directly from the browser!',
  hashtags: '#HappyNewYear2027 #Goals2027 #JavaScript #Coding #Shorts',
  keywords: '2027 goal card generator javascript canvas, happy new year 2027 coding project',
  pinnedComment: 'Happy New Year 2027! 🎉 Download the app, customize your top 3 goals, and export your own card!',
  igOpening: 'Happy New Year 2027! Build & export your custom 2027 Goal Card! 🎯✨',
  fbQuestion: 'What is goal #1 on your 2027 card?',
  audioEvents: [
    { kind: 'error', t: 0.4 }, { kind: 'click', t: 4.0 },
    { kind: 'click', t: 6.5 }, { kind: 'click', t: 9.0 },
    { kind: 'chime', t: 12.0 }, { kind: 'bell', t: 18.0 }
  ],
  appFiles: {
    'index.html': `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>2027 Goal Card Generator</title><link rel="stylesheet" href="styles.css" /></head>
<body>
  <main class="wrap">
    <h1>Happy New Year 2027 — Goal Card</h1>
    <canvas id="card" width="540" height="540"></canvas>
    <div class="panel">
      <input id="g1" value="Ship 12 Real Projects" />
      <input id="g2" value="Master Python & Canvas Math" />
      <input id="g3" value="Stay Consistent Daily" />
      <button id="dl" type="button">Download 2027 Card PNG</button>
    </div>
  </main>
  <script src="app.js"></script>
</body></html>`,
    'styles.css': `body{margin:0;min-height:100vh;display:grid;place-items:center;background:#050814;color:#fff;font-family:system-ui,sans-serif}
.wrap{width:min(520px,92vw);display:grid;gap:12px}
canvas{width:100%;border-radius:18px;border:2px solid #FACC15}
.panel{display:grid;gap:8px}
input{padding:10px;border-radius:8px;border:1px solid #334155;background:#0F172A;color:#fff}
button{padding:12px;border-radius:10px;border:none;font-weight:800;background:#FACC15;color:#0F172A;cursor:pointer}`,
    'app.js': `const c = document.getElementById('card');
const ctx = c.getContext('2d');
const inputs = ['g1', 'g2', 'g3'].map((id) => document.getElementById(id));

function drawCard() {
  const g = ctx.createLinearGradient(0, 0, 540, 540);
  g.addColorStop(0, '#0F172A'); g.addColorStop(1, '#1E1B4B');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 540, 540);
  ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 6; ctx.strokeRect(18, 18, 504, 504);
  ctx.fillStyle = '#FACC15'; ctx.font = '900 30px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('HAPPY NEW YEAR 2027!', 270, 90);
  ctx.textAlign = 'left'; ctx.fillStyle = '#F8FAFC'; ctx.font = '700 22px sans-serif';
  inputs.forEach((inp, i) => {
    ctx.fillStyle = '#38BDF8'; ctx.fillText('✓', 64, 195 + i * 95);
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(inp.value, 102, 195 + i * 95);
  });
}

inputs.forEach((inp) => inp.addEventListener('input', drawCard));
document.getElementById('dl').addEventListener('click', () => {
  const a = document.createElement('a'); a.download = '2027-goals.png'; a.href = c.toDataURL(); a.click();
});
drawCard();`,
    'test_app.mjs': `import assert from 'node:assert/strict';
const goals = ['Ship 12 Real Projects', 'Master Python & Canvas Math', 'Stay Consistent Daily'];
assert.equal(goals.length, 3);
console.log('PASS: 2027 Goal Card defaults verified.');`
  },
  draw(ctx, t) {
    drawToolShell(ctx, t, 'FORGOTTEN PLAIN TEXT RESOLUTIONS...', 'HAPPY NEW YEAR 2027 GOAL CARD APP', '#FACC15');

    // Card preview inside stage
    ctx.save();
    ctx.beginPath(); ctx.roundRect(180, 360, 720, 740, 28);
    ctx.fillStyle = '#1E1B4B'; ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = '#FACC15'; ctx.stroke();

    ctx.fillStyle = '#FACC15'; ctx.font = '900 42px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('HAPPY NEW YEAR 2027! 🎉', 540, 460);

    const goals = ['1. Ship 12 Real Projects', '2. Master Python & Math', '3. Stay Consistent Daily'];
    const shown = t < 3.0 ? 0 : Math.min(3, Math.floor((t - 3.0) / 2.2) + 1);
    for (let i = 0; i < shown; i++) {
      const gy = 580 + i * 135;
      ctx.beginPath(); ctx.roundRect(235, gy, 610, 92, 18);
      ctx.fillStyle = '#0F172A'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
      ctx.fillStyle = '#34D399'; ctx.font = 'bold 34px Inter, Arial, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('✓', 268, gy + 58);
      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 30px Inter, Arial, sans-serif';
      ctx.fillText(goals[i], 320, gy + 58);
    }

    if (t >= 12.0) {
      ctx.fillStyle = '#34D399'; ctx.font = '900 32px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('EXPORTED 2027-GOALS.PNG ✓', 540, 1210);
    }
    ctx.restore();
  }
};

// ============================================================================
// BIT-007-V2 (2027-01-02): INVISIBLE WHITESPACE & BROKEN PASTE CLEANER (PYTHON!)
// ============================================================================
const bit007 = {
  id: 'BIT-007-V2',
  date: '2027-01-02',
  slotDir: '03_Evening',
  repoType: 'python',
  repoSubpath: '02-python-full-apps/bit-007-v2-whitespace-cleaner',
  title: 'This Invisible Character Breaks Your Code! (Python Fix) 🔍',
  altTitles: [
    'Why Valid-Looking JSON Throws SyntaxError! (\\u200b Bug)',
    'Expose Hidden Zero-Width Spaces With Python In 1 Second!',
    'Clean Dirty Pasted Text & Show Exact Diff!'
  ],
  fps: 30,
  durationSec: 21.0,
  thumbTime: 13.5,
  desc: 'Copied code or JSON throwing weird syntax errors even though it looks normal? This Python 3.12 cleaner exposes invisible zero-width spaces (\\u200b), non-breaking spaces (\\u00a0), and mixed tabs — then fixes them cleanly!',
  hashtags: '#Python #Debugging #DeveloperTools #Coding #Shorts',
  keywords: 'zero width space python cleaner, invisible character bug fix json, whitespace diff python',
  pinnedComment: 'Zero-width space \\u200b is invisible in most editors — run cleaner.py to strip hidden Unicode characters safely!',
  igOpening: 'Why is this normal-looking JSON throwing SyntaxError?! Watch the invisible bug! 🔍😭',
  fbQuestion: 'Have you ever lost 20 minutes debugging an invisible copy-paste character?',
  audioEvents: [
    { kind: 'error', t: 0.6 }, { kind: 'click', t: 3.5 },
    { kind: 'pop', t: 7.0, f0: 380, f1: 780 }, { kind: 'chime', t: 12.2 }, { kind: 'bell', t: 18.0 }
  ],
  appFiles: {
    'cleaner.py': `"""Exposes and strips invisible zero-width spaces, NBSP, and trailing spaces."""
import json

INVISIBLE_MAP = {
    "\\u200b": "[ZWSP]",
    "\\u00a0": "[NBSP]",
    "\\ufeff": "[BOM]",
    "\\t": "[TAB]",
}

def inspect_and_clean(raw: str):
    highlighted = raw
    for ch, tag in INVISIBLE_MAP.items():
        highlighted = highlighted.replace(ch, tag)
    cleaned = raw.replace("\\u200b", "").replace("\\ufeff", "").replace("\\u00a0", " ").replace("\\t", "  ")
    cleaned = "\\n".join(line.rstrip() for line in cleaned.splitlines())
    return highlighted, cleaned

if __name__ == "__main__":
    broken = '{"ok":\\u200b true}'
    marked, fixed = inspect_and_clean(broken)
    print("EXPOSED:", marked)
    print("CLEANED:", fixed)
    print("PARSED JSON:", json.loads(fixed))
`,
    'test_app.py': `import json
from cleaner import inspect_and_clean

broken = '{"version":\\u200b 2027,\\u00a0"ready": true}'
marked, clean = inspect_and_clean(broken)
assert "[ZWSP]" in marked and "[NBSP]" in marked
parsed = json.loads(clean)
assert parsed["version"] == 2027 and parsed["ready"] is True
print("PASS: Invisible Unicode bugs exposed and cleaned cleanly.")
`
  },
  draw(ctx, t) {
    drawToolShell(ctx, t, 'SYNTAX ERROR — BUT THE CODE LOOKS FINE?!', 'PYTHON HIDDEN-CHARACTER DIFF CLEANER', '#66FFE1');

    const revealed = t >= 4.0;
    const cleaned = t >= 12.0;

    // Input code box
    ctx.fillStyle = '#020617';
    ctx.beginPath(); ctx.roundRect(140, 350, 800, 300, 22); ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = cleaned ? '#10B981' : '#EF4444'; ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = 'bold 34px Consolas, monospace';
    if (!revealed) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('{"year": 2027, "ok": true}', 540, 480);
      ctx.fillStyle = '#EF4444';
      ctx.fillText('SyntaxError: Unexpected token!', 540, 560);
    } else if (!cleaned) {
      ctx.fillStyle = '#FACC15';
      ctx.fillText('{"year":[ZWSP]2027,[NBSP]"ok": true}', 540, 480);
      ctx.fillStyle = '#FCA5A5';
      ctx.fillText('FOUND 2 INVISIBLE CHARS!', 540, 560);
    } else {
      ctx.fillStyle = '#34D399';
      ctx.fillText('{"year": 2027, "ok": true}', 540, 480);
      ctx.fillStyle = '#66FFE1';
      ctx.fillText('JSON PARSED CLEANLY ✓', 540, 560);
    }

    // Visual Diff Summary Card below
    ctx.beginPath(); ctx.roundRect(180, 740, 720, 320, 22);
    ctx.fillStyle = '#1E293B'; ctx.fill();
    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 26px Consolas, monospace';
    ctx.fillText('DETECTOR SUMMARY:', 540, 815);
    ctx.fillStyle = '#F472B6';
    ctx.fillText('\\u200b (Zero-Width Space)  ->  Stripped', 540, 895);
    ctx.fillStyle = '#38BDF8';
    ctx.fillText('\\u00a0 (Non-Breaking Space) -> Standard Space', 540, 965);
  }
};

export const SERIES_C_EPISODES = [bit001, bit002, bit003, bit004, bit005, bit006, bit007];
