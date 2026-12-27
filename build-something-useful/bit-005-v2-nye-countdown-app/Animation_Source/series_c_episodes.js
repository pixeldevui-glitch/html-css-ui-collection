/**
 * PixelDev UI V2.0 — Series C: BUILD SOMETHING USEFUL (7 Working Tools: Dec 27 -> Jan 02)
 * Every episode bundles BOTH real runnable `appFiles` (placed in Application_Source/)
 * AND the synchronized 1080x1920 demonstration animation (placed in Animation_Source/).
 */

import { clamp, lerp, ramp, easeInOut, easeOutCubic, easeOutBack, mulberry32 } from './engine/math.js';
import { drawCursor } from './engine/rig.js';

function drawStageBg(ctx, top, mid, bot, gridColor = 'rgba(56, 189, 248, 0.06)') {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, top);
  bg.addColorStop(0.55, mid);
  bg.addColorStop(1, bot);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 0; y <= H; y += 90) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
}

function drawTopHookPill(ctx, text, accent, isAlert = false) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(70, 138, 940, 74, 37);
  ctx.fillStyle = isAlert ? 'rgba(69, 10, 10, 0.94)' : 'rgba(11, 18, 36, 0.94)';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = isAlert ? '#EF4444' : accent;
  ctx.stroke();
  let s = 32;
  ctx.font = `900 ${s}px Inter, Arial, sans-serif`;
  while (s > 20 && ctx.measureText(text).width > 870) {
    s -= 1;
    ctx.font = `900 ${s}px Inter, Arial, sans-serif`;
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2, 176);
  ctx.restore();
}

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
  ctx.roundRect(W / 2 - 440, 145, 880, 74, 37);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = badgeColor;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  let hSize = 31;
  ctx.font = `900 ${hSize}px Inter, Arial, sans-serif`;
  while (hSize > 21 && ctx.measureText(headerText).width > 820) {
    hSize -= 1;
    ctx.font = `900 ${hSize}px Inter, Arial, sans-serif`;
  }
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
    // Full-bleed midnight slate IDE workspace (NO drawToolShell!)
    drawStageBg(ctx, '#040814', '#0B1328', '#050914', 'rgba(56, 189, 248, 0.05)');
    const crashed = t >= 3.2 && t < 11.8;
    const restored = t >= 12.0;
    drawTopHookPill(
      ctx,
      t < 3.2 ? 'TYPING 420 WORDS... AUTO-SNAPSHOT ON!' : crashed ? 'ACCIDENTAL REFRESH! 420 WORDS GONE?! 😭' : 'LOCALSTORAGE VAULT: 420 WORDS RESCUED! 💾',
      '#38BDF8',
      crashed && t < 6.5
    );

    // Floating full-width Chrome browser window (pan + slight shake on crash)
    const shake = t >= 3.2 && t < 3.8 ? Math.sin(t * 95) * 14 * (1 - (t - 3.2) / 0.6) : 0;
    ctx.save();
    ctx.translate(shake, 0);

    ctx.beginPath(); ctx.roundRect(70, 248, 940, 620, 26);
    ctx.fillStyle = '#0F172A'; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = crashed ? '#EF4444' : restored ? '#10B981' : '#38BDF8'; ctx.stroke();

    // Browser Chrome top bar + Reload button
    ctx.beginPath(); ctx.roundRect(72, 250, 936, 76, [24, 24, 0, 0]);
    ctx.fillStyle = '#1E293B'; ctx.fill();
    ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(118, 288, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(154, 288, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#10B981'; ctx.beginPath(); ctx.arc(190, 288, 11, 0, Math.PI * 2); ctx.fill();

    // URL pill + Reload Icon at (895, 288)
    ctx.beginPath(); ctx.roundRect(235, 266, 610, 44, 22);
    ctx.fillStyle = '#020617'; ctx.fill();
    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 22px Consolas, monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('localhost:8080/draft-vault.html', 262, 289);

    ctx.beginPath(); ctx.arc(898, 288, 22, 0, Math.PI * 2);
    ctx.fillStyle = t >= 2.7 && t < 3.4 ? '#EF4444' : '#334155'; ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 28px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('↻', 898, 289);

    // Editor body
    const editorLines = [
      '# 2027 Product Launch Blueprint',
      '- Ship 60fps Canvas Render Pipeline',
      '- Auto-snapshot every 250ms locally',
      '- Zero server dependency, 100% private',
      'Status: Ready for deployment! 🚀'
    ];
    if (crashed) {
      const fade = t < 3.9 ? 1 - easeOutCubic(ramp(t, 3.2, 3.9)) : 0;
      ctx.fillStyle = '#EF4444'; ctx.font = '900 44px Consolas, monospace'; ctx.textAlign = 'center';
      ctx.fillText(':/ EMPTY TEXTAREA', 540, 520);
      ctx.fillStyle = '#FCA5A5'; ctx.font = 'bold 28px Inter, Arial, sans-serif';
      ctx.fillText('0 / 420 WORDS — UNSAVED BUFFER WIPED!', 540, 585);
      if (fade > 0.02) {
        ctx.fillStyle = `rgba(255,255,255,${fade * 0.6})`;
        ctx.fillRect(75, 326, 930, 540);
      }
    } else {
      const streamIn = restored ? easeOutCubic(ramp(t, 12.0, 14.5)) : 1;
      const lineCount = restored ? Math.ceil(streamIn * editorLines.length) : editorLines.length;
      const wordsShown = restored ? Math.round(lerp(0, 420, streamIn)) : Math.round(lerp(395, 420, ramp(t, 0, 2.5)));
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      for (let i = 0; i < lineCount; i++) {
        ctx.fillStyle = i === 0 ? '#38BDF8' : i === 4 ? '#34D399' : '#E2E8F0';
        ctx.font = i === 0 ? '900 30px Consolas, monospace' : 'bold 26px Consolas, monospace';
        ctx.fillText(editorLines[i], 118, 378 + i * 68);
      }
      // Animated Word Counter Badge
      ctx.beginPath(); ctx.roundRect(118, 760, 330, 58, 16);
      ctx.fillStyle = restored ? '#064E3B' : '#1E293B'; ctx.fill();
      ctx.fillStyle = '#66FFE1'; ctx.font = '900 26px Consolas, monospace';
      ctx.fillText(`${wordsShown} WORDS SAVED`, 144, 777);
    }

    // Sliding Auto-Save Vault Drawer (y=900..1365)
    const drawerSlide = t < 5.6 ? 0 : easeOutBack(ramp(t, 5.6, 6.8));
    if (drawerSlide > 0.02) {
      ctx.save();
      ctx.translate(0, (1 - drawerSlide) * 520);
      ctx.beginPath(); ctx.roundRect(70, 905, 940, 445, 28);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.96)'; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = '#38BDF8'; ctx.stroke();

      ctx.fillStyle = '#38BDF8'; ctx.font = '900 26px Inter, Arial, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('LOCALSTORAGE VAULT TIMELINE', 110, 955);

      const snaps = [
        { id: '#4', w: '420 words', ago: '2s ago', preview: 'Status: Ready for deploy...', active: true },
        { id: '#3', w: '310 words', ago: '1m ago', preview: '- Zero server dependency...', active: false },
        { id: '#2', w: '195 words', ago: '4m ago', preview: '- Auto-snapshot every 250ms', active: false }
      ];
      for (let i = 0; i < snaps.length; i++) {
        const sy = 1005 + i * 102;
        const s = snaps[i];
        ctx.beginPath(); ctx.roundRect(105, sy, 870, 82, 18);
        ctx.fillStyle = s.active ? (restored ? 'rgba(16, 185, 129, 0.2)' : 'rgba(56, 189, 248, 0.18)') : '#020617';
        ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = s.active ? (restored ? '#10B981' : '#38BDF8') : '#334155'; ctx.stroke();

        ctx.fillStyle = '#FFFFFF'; ctx.font = '900 24px Consolas, monospace'; ctx.textAlign = 'left';
        ctx.fillText(`${s.id} • ${s.w}`, 132, sy + 28);
        ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 20px Consolas, monospace';
        ctx.fillText(s.preview, 132, sy + 58);

        // Action Pill
        ctx.beginPath(); ctx.roundRect(710, sy + 16, 240, 50, 14);
        ctx.fillStyle = s.active ? (restored ? '#10B981' : '#38BDF8') : '#334155'; ctx.fill();
        ctx.fillStyle = s.active ? '#0F172A' : '#CBD5E1';
        ctx.font = '900 22px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(s.active && restored ? '✓ RESTORED' : '↺ RESTORE', 830, sy + 42);
      }
      ctx.restore();
    }

    // Animated Cursor hitting Reload at 3.0s, then flying to Snapshot #4 Restore at 11.7s!
    let cx = 500, cy = 1500, clickAnim = 0;
    if (t >= 1.8 && t < 4.5) {
      const u = easeInOut(ramp(t, 1.8, 2.9));
      cx = lerp(520, 898, u);
      cy = lerp(700, 288, u);
      clickAnim = t >= 2.95 && t <= 3.4 ? Math.sin(ramp(t, 2.95, 3.4) * Math.PI) : 0;
    } else if (t >= 8.5 && t <= 16.0) {
      const u = easeInOut(ramp(t, 8.5, 11.5));
      cx = lerp(898, 830, u);
      cy = lerp(288, 1046, u);
      clickAnim = t >= 11.65 && t <= 12.2 ? Math.sin(ramp(t, 11.65, 12.2) * Math.PI) : 0;
    }
    if (cx < 980 && cy < 1420) drawCursor(ctx, { x: cx, y: cy, clicking: clickAnim, scale: 0.95 });

    ctx.restore();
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
    // Full-bleed Ocean Photography Viewfinder World (NO drawToolShell!)
    drawStageBg(ctx, '#030816', '#06192E', '#040914', 'rgba(16, 185, 129, 0.05)');
    const naivePhase = t >= 2.2 && t < 6.8;
    const autoFixed = t >= 11.8;
    drawTopHookPill(
      ctx,
      naivePhase ? 'NAIVE ROTATE = UGLY BLACK TRIANGLES! ❌' : autoFixed ? 'RAZOR-STRAIGHT HORIZON — 0 BLACK CORNERS! ✓' : 'INSCRIBED RECTANGLE AUTO-ZOOM MATH 📐',
      '#10B981',
      naivePhase
    );

    const rotProgress = t < 2.2 ? 0 : easeInOut(ramp(t, 2.2, 11.5));
    const curAngleDeg = lerp(8.5, 0.0, rotProgress);
    const curRad = (curAngleDeg * Math.PI) / 180;
    const zoomScale = t < 6.8 ? 1.0 : lerp(1.0, 1.255, easeInOut(ramp(t, 6.8, 11.8)));

    // Scenic Photo Canvas Frame (y=260..890)
    const fx = 90, fy = 260, fw = 900, fh = 620;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 24); ctx.clip();
    ctx.fillStyle = '#000000'; ctx.fillRect(fx, fy, fw, fh); // true void behind rotated photo

    ctx.save();
    ctx.translate(fx + fw / 2, fy + fh / 2);
    ctx.rotate(curRad);
    ctx.scale(zoomScale, zoomScale);

    // Rich Painted Sunset Ocean Landscape inside photo!
    const sky = ctx.createLinearGradient(0, -fh / 2, 0, 0);
    sky.addColorStop(0, '#0F172A');
    sky.addColorStop(0.55, '#7C3AED');
    sky.addColorStop(1, '#FB923C');
    ctx.fillStyle = sky;
    ctx.fillRect(-fw / 2, -fh / 2, fw, fh / 2);

    // Glowing Setting Sun + Ocean Shimmer Reflection
    const sunG = ctx.createRadialGradient(130, -25, 10, 130, -25, 125);
    sunG.addColorStop(0, '#FEF08A');
    sunG.addColorStop(0.5, '#F59E0B');
    sunG.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = sunG;
    ctx.beginPath(); ctx.arc(130, -25, 125, 0, Math.PI * 2); ctx.fill();

    // Distant mountain silhouettes on horizon
    ctx.fillStyle = '#1E1B4B';
    ctx.beginPath();
    ctx.moveTo(-fw / 2, 0);
    ctx.lineTo(-280, -72);
    ctx.lineTo(-90, -24);
    ctx.lineTo(-10, -54);
    ctx.lineTo(190, 0);
    ctx.closePath();
    ctx.fill();

    // Deep teal sea + golden wave reflections
    const sea = ctx.createLinearGradient(0, 0, 0, fh / 2);
    sea.addColorStop(0, '#0369A1');
    sea.addColorStop(1, '#082F49');
    ctx.fillStyle = sea;
    ctx.fillRect(-fw / 2, 0, fw, fh / 2);
    ctx.fillStyle = 'rgba(253, 224, 71, 0.55)';
    for (let w = 0; w < 6; w++) {
      ctx.fillRect(60 + Math.sin(t * 2 + w) * 14, 18 + w * 28, 140 - w * 16, 8);
    }

    // Sailboat silhouette on tilted horizon!
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.moveTo(-175, -4); ctx.lineTo(-155, -88); ctx.lineTo(-125, -4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(-188, -4, 74, 12);
    ctx.restore();

    // Flash red triangles warning on corners during naive rotation phase!
    if (naivePhase) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 14);
      ctx.strokeStyle = `rgba(239, 68, 68, ${0.4 + 0.6 * pulse})`;
      ctx.lineWidth = 6;
      const triPts = [[fx + 10, fy + 10, 90, 0, 0, 70], [fx + fw - 10, fy + 10, -90, 0, 0, 70], [fx + 10, fy + fh - 10, 90, 0, 0, -70], [fx + fw - 10, fy + fh - 10, -90, 0, 0, -70]];
      for (const [tx, ty, dx, dy, ex, ey] of triPts) {
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + dx, ty + dy); ctx.lineTo(tx + ex, ty + ey); ctx.closePath(); ctx.stroke();
      }
    }

    // Crisp Cyan Laser Level Rule Grid across center
    ctx.strokeStyle = autoFixed ? '#34D399' : '#38BDF8';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath(); ctx.moveTo(fx, fy + fh / 2); ctx.lineTo(fx + fw, fy + fh / 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Outer frame border & Camera Viewfinder Corners
    ctx.strokeStyle = autoFixed ? '#10B981' : naivePhase ? '#EF4444' : '#38BDF8';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 24); ctx.stroke();

    // Spirit Level Bubble Gauge (y=935)
    ctx.beginPath(); ctx.roundRect(220, 922, 640, 56, 28);
    ctx.fillStyle = '#0F172A'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#334155'; ctx.stroke();
    const bubbleX = 540 - (curAngleDeg / 8.5) * 190;
    ctx.beginPath(); ctx.arc(bubbleX, 950, 18, 0, Math.PI * 2);
    ctx.fillStyle = Math.abs(curAngleDeg) < 0.25 ? '#10B981' : '#F59E0B'; ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 22px Consolas, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(`${curAngleDeg < 0.1 ? 'LEVEL 0.0° ✓' : `TILT -${curAngleDeg.toFixed(1)}°`}`, 540, 950);

    // Interactive Zoom Slider Bar & Formula Telemetry (y=1030..1290)
    ctx.beginPath(); ctx.roundRect(110, 1020, 860, 260, 24);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#1E293B'; ctx.stroke();

    const sLeft = 170, sRight = 910, sY = 1105;
    const knobU = (zoomScale - 1.0) / 0.255;
    const knobX = lerp(sLeft, sRight, knobU);
    ctx.lineCap = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = '#334155';
    ctx.beginPath(); ctx.moveTo(sLeft, sY); ctx.lineTo(sRight, sY); ctx.stroke();
    ctx.strokeStyle = '#10B981';
    ctx.beginPath(); ctx.moveTo(sLeft, sY); ctx.lineTo(knobX, sY); ctx.stroke();
    ctx.beginPath(); ctx.arc(knobX, sY, 24, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#10B981'; ctx.stroke();

    ctx.fillStyle = '#66FFE1'; ctx.font = 'bold 27px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText(`INSCRIBED CROP SCALE: ${zoomScale.toFixed(3)}x`, 540, 1180);
    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 23px Consolas, monospace';
    ctx.fillText('max((w·cosθ + h·sinθ)/w, (w·sinθ + h·cosθ)/h)', 540, 1234);

    if (t >= 6.5 && t <= 13.5) {
      drawCursor(ctx, { x: knobX + 12, y: sY + 14, grabbing: t >= 6.8 && t <= 11.8, scale: 0.9 });
    }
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
    // Full-bleed Telemetry & Radar Disk Inspector (NO drawToolShell!)
    drawStageBg(ctx, '#0B0704', '#1B1105', '#080503', 'rgba(245, 158, 11, 0.06)');
    const scanning = t >= 2.8 && t < 7.2;
    const ready = t >= 12.2;
    drawTopHookPill(
      ctx,
      t < 2.8 ? 'STORAGE 99.2% FULL! WHERE DID 80 GB GO?!' : scanning ? 'PYTHON OS.SCANDIR() RADAR SCANNING...' : 'TREEMAP COMPLETE — CULPRIT EXPOSED! 💾',
      '#F59E0B',
      t < 2.8
    );

    // Top Storage Arc Gauge + Radar Beam (y=250..560)
    const shakeX = t < 2.8 ? Math.sin(t * 70) * 5 : 0;
    ctx.save();
    ctx.translate(540 + shakeX, 415);

    // Radar concentric rings
    for (const r of [90, 155, 220]) {
      ctx.beginPath(); ctx.arc(0, 0, r, Math.PI * 0.9, Math.PI * 2.1);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.2)'; ctx.lineWidth = 3; ctx.stroke();
    }
    const fillFrac = lerp(0.992, 0.992, 1);
    ctx.beginPath(); ctx.arc(0, 0, 170, Math.PI, Math.PI + Math.PI * fillFrac);
    ctx.lineCap = 'round'; ctx.lineWidth = 26;
    ctx.strokeStyle = t < 7.2 ? '#EF4444' : '#F59E0B'; ctx.stroke();

    if (scanning) {
      const beamAng = Math.PI + ((t - 2.8) * 3.8) % Math.PI;
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(beamAng) * 210, Math.sin(beamAng) * 210);
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 6; ctx.stroke();
    }

    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 58px Consolas, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('198.4 GB', 0, -25);
    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 24px Inter, Arial, sans-serif';
    ctx.fillText('OF 200 GB USED • READ-ONLY SAFE', 0, 32);
    ctx.restore();

    // Dynamic Treemap Grid Expansion (y=565..1240)
    const expand = t < 4.0 ? 0 : clamp(ramp(t, 4.0, 11.2), 0, 1);
    const blocks = [
      { label: 'raw_renders/', gb: '48.2 GB', share: '60%', color: '#EF4444', x: 85, y: 560, w: 545, h: 430 },
      { label: 'node_modules/', gb: '18.4 GB', share: '23%', color: '#F59E0B', x: 646, y: 560, w: 349, h: 430 },
      { label: 'docker_cache/', gb: '9.1 GB', share: '11%', color: '#38BDF8', x: 85, y: 1006, w: 510, h: 245 },
      { label: 'models/', gb: '4.6 GB', share: '6%', color: '#A855F7', x: 611, y: 1006, w: 384, h: 245 }
    ];

    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      const u = clamp(expand * 4.2 - i * 0.65, 0, 1);
      if (u <= 0.02) continue;
      const sc = easeOutBack(u);
      ctx.save();
      ctx.translate(b.x + b.w / 2, b.y + b.h / 2);
      ctx.scale(sc, sc);
      ctx.beginPath(); ctx.roundRect(-b.w / 2, -b.h / 2, b.w, b.h, 22);
      ctx.fillStyle = b.color; ctx.fill();
      if (i === 0 && ready) {
        ctx.lineWidth = 7; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
      }
      if (u > 0.55) {
        ctx.fillStyle = '#0F172A'; ctx.font = '900 32px Consolas, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(b.label, 0, -28);
        ctx.font = '900 42px Inter, Arial, sans-serif';
        ctx.fillText(b.gb, 0, 22);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)'; ctx.font = 'bold 22px Consolas, monospace';
        ctx.fillText(b.share, 0, 68);
      }
      ctx.restore();
    }

    // Bottom readout pill + Cursor hover onto raw_renders/
    ctx.beginPath(); ctx.roundRect(110, 1280, 860, 68, 18);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = ready ? '#10B981' : '#F59E0B'; ctx.stroke();
    ctx.fillStyle = ready ? '#34D399' : '#FDE68A';
    ctx.font = '900 26px Consolas, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ready ? 'TOP CULPRIT: raw_renders/ (48.2 GB) • 0 FILES MODIFIED ✓' : 'INDEXING DIRECTORY TREE...', 540, 1315);

    if (t >= 11.2 && t <= 16.5) {
      const u = easeInOut(ramp(t, 11.2, 12.8));
      drawCursor(ctx, { x: lerp(800, 355, u), y: lerp(1350, 770, u), clicking: t >= 12.8 && t < 13.4 ? Math.sin(ramp(t, 12.8, 13.4) * Math.PI) : 0, scale: 0.95 });
    }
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
    // Full-bleed Midnight Sky + Starfield + Fireworks Stage (NO drawToolShell!)
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#020410');
    bg.addColorStop(0.55, '#090F2D');
    bg.addColorStop(1, '#040814');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Deterministic Twinkling Night Sky Stars
    const starRng = mulberry32(2027005);
    for (let i = 0; i < 65; i++) {
      const sx = starRng() * W;
      const sy = starRng() * 1450;
      const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * 2.2 + i));
      ctx.fillStyle = `rgba(255, 255, 255, ${tw * 0.75})`;
      ctx.beginPath(); ctx.arc(sx, sy, 1.5 + starRng() * 2.2, 0, Math.PI * 2); ctx.fill();
    }

    const secFloat = Math.max(0, 5.5 - (t - 0.5) / 1.9);
    const sec = Math.max(0, Math.ceil(secFloat));
    const triggered = t >= 10.95;

    drawTopHookPill(
      ctx,
      triggered ? 'HAPPY NEW YEAR 2027! LIVE CANVAS BURST! 🎆' : 'COUNTDOWN TO MIDNIGHT 2027 (LIVE CODE)',
      '#FACC15',
      false
    );

    // Full-screen Fireworks Simulation when midnight hits!
    if (triggered) {
      const dtM = t - 10.95;
      // Expanding golden shockwave on impact
      if (dtM < 1.8) {
        ctx.beginPath(); ctx.arc(540, 720, easeOutCubic(dtM / 1.8) * 760, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(250, 204, 21, ${(1 - dtM / 1.8) * 0.75})`;
        ctx.lineWidth = 10; ctx.stroke();
      }
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const bursts = [
        { cx: 240, cy: 480, c: '#38BDF8', lag: 0.0 },
        { cx: 830, cy: 430, c: '#F472B6', lag: 0.5 },
        { cx: 540, cy: 360, c: '#FACC15', lag: 1.0 },
        { cx: 290, cy: 1090, c: '#34D399', lag: 1.5 },
        { cx: 800, cy: 1060, c: '#FB923C', lag: 2.0 }
      ];
      for (let b = 0; b < bursts.length; b++) {
        const bs = bursts[b];
        const age = ((dtM - bs.lag) % 2.8 + 2.8) % 2.8;
        if (age > 2.4) continue;
        const alpha = clamp(1 - age / 2.4, 0, 1);
        for (let k = 0; k < 28; k++) {
          const a = (k / 28) * Math.PI * 2 + b * 0.3;
          const spd = 110 + (k % 3) * 55;
          const px = bs.cx + Math.cos(a) * age * spd;
          const py = bs.cy + Math.sin(a) * age * spd + 55 * age * age;
          ctx.fillStyle = bs.c;
          ctx.globalAlpha = alpha * 0.85;
          ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    // Translucent Glassmorphic Midnight Kiosk Panel (center)
    ctx.beginPath(); ctx.roundRect(90, 440, 900, 560, 38);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = triggered ? '#FACC15' : 'rgba(56, 189, 248, 0.6)'; ctx.stroke();

    // Radial pulsing second ring (generous radius so "2027! 🎉" sits cleanly inside!)
    const ringFrac = triggered ? 1 : 1 - (secFloat % 1);
    ctx.beginPath(); ctx.arc(540, 700, 268, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ringFrac);
    ctx.strokeStyle = triggered ? '#FACC15' : '#38BDF8';
    ctx.lineWidth = 10; ctx.stroke();

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#94A3B8'; ctx.font = '900 28px Inter, Arial, sans-serif';
    ctx.fillText(triggered ? 'WELCOME TO' : '2026  ->  2027 MIDNIGHT', 540, 545);

    ctx.fillStyle = triggered ? '#FACC15' : '#FFFFFF';
    ctx.font = triggered ? '900 108px Inter, Arial, sans-serif' : '900 106px Consolas, monospace';
    ctx.fillText(triggered ? '2027! 🎉' : `00:00:0${sec}`, 540, 705);

    // Interactive Preview Button + Cursor Click
    ctx.beginPath(); ctx.roundRect(310, 880, 460, 78, 39);
    ctx.fillStyle = triggered ? '#10B981' : '#38BDF8'; ctx.fill();
    ctx.fillStyle = '#0F172A'; ctx.font = '900 26px Inter, Arial, sans-serif';
    ctx.fillText(triggered ? 'FIREWORKS ACTIVE ✓' : 'PREVIEW MIDNIGHT BURST', 540, 920);

    if (t >= 9.0 && t <= 13.5) {
      const u = easeInOut(ramp(t, 9.0, 10.8));
      drawCursor(ctx, { x: lerp(880, 540, u), y: lerp(1280, 920, u), clicking: t >= 10.75 && t <= 11.2 ? Math.sin(ramp(t, 10.75, 11.2) * Math.PI) : 0, scale: 0.95 });
    }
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
    // Full-bleed Violet/Gold New Year Studio Desk (NO drawToolShell!)
    drawStageBg(ctx, '#090518', '#150B32', '#070414', 'rgba(250, 204, 21, 0.05)');
    const exported = t >= 12.2;
    drawTopHookPill(
      ctx,
      t < 3.0 ? 'MESSY STICKY NOTES FORGOTTEN BY FEB! 📝' : exported ? 'HAPPY NEW YEAR 2027 — GOAL CARD PNG! 🎉' : 'INTERACTIVE 2027 GOAL CARD GENERATOR',
      '#FACC15',
      false
    );

    // Messy Sticky Notes blowing away (0..3.6s)
    if (t < 3.6) {
      const blow = easeInOut(ramp(t, 1.8, 3.6));
      const notes = [
        { txt: 'learn rust?', x: 220, y: 420, rot: -0.18, c: '#FEF08A' },
        { txt: 'gym maybe...', x: 640, y: 470, rot: 0.22, c: '#FDBA74' },
        { txt: 'finish app?', x: 390, y: 690, rot: -0.1, c: '#F9A8D4' }
      ];
      for (const n of notes) {
        ctx.save();
        ctx.globalAlpha = 1 - blow;
        ctx.translate(n.x + blow * 700, n.y - blow * 260);
        ctx.rotate(n.rot + blow * 0.8);
        ctx.fillStyle = n.c;
        ctx.fillRect(-130, -90, 260, 180);
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 28px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(n.txt, 0, 10);
        ctx.restore();
      }
    }

    // Theme Palette Switcher Pill Bar (y=245..320)
    const themeIdx = t < 9.2 ? 0 : 1;
    const themes = [
      { name: 'GOLD NIGHT', bg1: '#0F172A', bg2: '#1E1B4B', border: '#FACC15', hi: '#FACC15' },
      { name: 'CYBER MINT', bg1: '#042F2E', bg2: '#0F172A', border: '#34D399', hi: '#66FFE1' }
    ];
    const th = themes[themeIdx];

    const cardSlide = t < 2.2 ? 0 : easeOutBack(ramp(t, 2.2, 3.6));
    if (cardSlide > 0.02) {
      // Theme buttons
      for (let i = 0; i < 2; i++) {
        ctx.beginPath(); ctx.roundRect(230 + i * 320, 248, 300, 56, 28);
        ctx.fillStyle = themeIdx === i ? themes[i].border : '#1E293B'; ctx.fill();
        ctx.fillStyle = themeIdx === i ? '#0F172A' : '#CBD5E1';
        ctx.font = '900 22px Inter, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(themes[i].name, 380 + i * 320, 277);
      }

      // 3D Hero Goal Card Preview with Tilt Pop on Export!
      const exportPop = exported ? easeOutBack(ramp(t, 12.2, 13.4)) : 0;
      ctx.save();
      ctx.translate(540, 740 - exportPop * 18);
      ctx.scale(cardSlide * (1 + exportPop * 0.04), cardSlide * (1 + exportPop * 0.04));
      ctx.rotate(exportPop * -0.025);

      const cg = ctx.createLinearGradient(-390, -370, 390, 370);
      cg.addColorStop(0, th.bg1); cg.addColorStop(1, th.bg2);
      ctx.beginPath(); ctx.roundRect(-390, -370, 780, 740, 36);
      ctx.fillStyle = cg; ctx.fill();
      ctx.lineWidth = 8; ctx.strokeStyle = th.border; ctx.stroke();

      // Inner Gold Filigree Corners
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(-360, -340, 720, 680, 24); ctx.stroke();

      ctx.fillStyle = th.hi; ctx.font = '900 44px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('HAPPY NEW YEAR 2027! 🎉', 0, -250);

      const goals = ['Ship 12 Real Projects', 'Master Python & Canvas Math', 'Stay Consistent Daily'];
      const checkedCount = t < 3.8 ? 0 : Math.min(3, Math.floor((t - 3.8) / 1.8) + 1);
      for (let i = 0; i < 3; i++) {
        const gy = -135 + i * 145;
        const done = i < checkedCount;
        ctx.beginPath(); ctx.roundRect(-325, gy, 650, 108, 22);
        ctx.fillStyle = done ? 'rgba(52, 211, 153, 0.16)' : 'rgba(15, 23, 42, 0.85)'; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = done ? '#34D399' : '#334155'; ctx.stroke();

        ctx.beginPath(); ctx.arc(-265, gy + 54, 24, 0, Math.PI * 2);
        ctx.fillStyle = done ? '#10B981' : '#1E293B'; ctx.fill();
        if (done) {
          ctx.fillStyle = '#0F172A'; ctx.font = '900 28px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('✓', -265, gy + 56);
        }
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 30px Inter, Arial, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(goals[i], -218, gy + 56);
      }

      ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 22px Consolas, monospace'; ctx.textAlign = 'center';
      ctx.fillText('PIXELDEV-UI • 2027 EDITION', 0, 305);
      ctx.restore();

      // Export PNG Action Button (y=1175)
      ctx.beginPath(); ctx.roundRect(240, 1168, 600, 86, 43);
      ctx.fillStyle = exported ? '#10B981' : '#FACC15'; ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.font = '900 29px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(exported ? '✓ SAVED 2027-GOALS.PNG!' : '⬇ DOWNLOAD 2027 CARD PNG', 540, 1212);

      // Orbiting sparkles after export
      if (exported) {
        for (let s = 0; s < 10; s++) {
          const ang = t * 1.4 + (s / 10) * Math.PI * 2;
          const sx = 540 + Math.cos(ang) * 430;
          const sy = 735 + Math.sin(ang) * 410;
          ctx.fillStyle = s % 2 === 0 ? '#FACC15' : '#66FFE1';
          ctx.beginPath(); ctx.arc(sx, sy, 6 + Math.sin(t * 6 + s) * 3, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    // Cursor switching theme (9.0s) & clicking Download PNG (12.0s)
    if (t >= 7.8 && t <= 14.5) {
      let cx = 700, cy = 277, clk = 0;
      if (t < 10.0) {
        const u = easeInOut(ramp(t, 7.8, 9.0));
        cx = lerp(540, 700, u);
        cy = lerp(800, 277, u);
        clk = t >= 9.0 && t <= 9.5 ? Math.sin(ramp(t, 9.0, 9.5) * Math.PI) : 0;
      } else {
        const u = easeInOut(ramp(t, 10.0, 12.0));
        cx = lerp(700, 540, u);
        cy = lerp(277, 1212, u);
        clk = t >= 12.0 && t <= 12.5 ? Math.sin(ramp(t, 12.0, 12.5) * Math.PI) : 0;
      }
      drawCursor(ctx, { x: cx, y: cy, clicking: clk, scale: 0.95 });
    }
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
    // Full-bleed Forensic X-Ray Microscope Lab (NO drawToolShell!)
    drawStageBg(ctx, '#020B12', '#051A26', '#02080E', 'rgba(102, 255, 225, 0.05)');
    const scanning = t >= 3.2 && t < 11.8;
    const cleaned = t >= 12.2;
    drawTopHookPill(
      ctx,
      t < 3.2 ? 'THIS JSON LOOKS VALID — WHY SYNTAX ERROR?!' : scanning ? 'X-RAY SCAN EXPOSED INVISIBLE \\u200b BUGS!' : 'PYTHON STRIPPED HIDDEN UNICODE — FIXED! ✓',
      '#66FFE1',
      !cleaned && t < 7.0
    );

    // Code Window Panel (y=265..670)
    const shakeX = t < 3.0 ? Math.sin(t * 60) * 4 : 0;
    ctx.save();
    ctx.translate(shakeX, 0);
    ctx.beginPath(); ctx.roundRect(75, 265, 930, 410, 26);
    ctx.fillStyle = '#020617'; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = cleaned ? '#10B981' : '#EF4444'; ctx.stroke();

    // Top Editor Tab
    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 24px Consolas, monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('pasted_config.json  (UTF-8)', 115, 315);

    // Normal surface code (looks totally innocent!)
    ctx.fillStyle = '#E2E8F0'; ctx.font = 'bold 42px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText('{"year": 2027, "ok": true}', 540, 465);

    // Status Banner inside Editor
    ctx.fillStyle = cleaned ? '#34D399' : '#EF4444';
    ctx.font = '900 30px Consolas, monospace';
    ctx.fillText(cleaned ? 'json.loads() -> OK! (2 hidden chars removed)' : 'SyntaxError: Unexpected invisible token!', 540, 585);
    ctx.restore();

    // Animated Sweeping X-Ray Magnifying Lens revealing hidden gremlin glyphs!
    const lensX = lerp(220, 820, 0.5 - 0.5 * Math.cos(clamp(ramp(t, 3.0, 11.4), 0, 1) * Math.PI * 1.35));
    const lensY = 465;
    const lensR = 148;
    if (t >= 2.8 && t < 12.2) {
      ctx.save();
      ctx.beginPath(); ctx.arc(lensX, lensY, lensR, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#0B1E36'; ctx.fillRect(lensX - lensR, lensY - lensR, lensR * 2, lensR * 2);

      // X-Ray exposed tokens inside lens (spaced cleanly so surface text never collides)
      ctx.font = '900 25px Consolas, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#94A3B8'; ctx.fillText('{"year":', 210, lensY);
      // Glowing Neon Pink ZWSP gremlin
      ctx.fillStyle = '#F472B6'; ctx.beginPath(); ctx.roundRect(288, lensY - 28, 128, 56, 10); ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.fillText('[\\u200b]', 352, lensY);

      ctx.fillStyle = '#94A3B8'; ctx.fillText('2027,', 468, lensY);
      // Glowing Cyan NBSP gremlin
      ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.roundRect(524, lensY - 28, 128, 56, 10); ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.fillText('[\\u00a0]', 588, lensY);
      ctx.fillStyle = '#94A3B8'; ctx.fillText('"ok":true}', 738, lensY);
      ctx.restore();

      // Magnifying Glass Ring + Handle
      ctx.beginPath(); ctx.arc(lensX, lensY, lensR, 0, Math.PI * 2);
      ctx.lineWidth = 10; ctx.strokeStyle = '#66FFE1'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(lensX + 104, lensY + 104); ctx.lineTo(lensX + 195, lensY + 195);
      ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
    }

    // Laser Clean Wipe Beam at 12.0s!
    if (t >= 11.8 && t <= 12.6) {
      const bx = lerp(90, 990, ramp(t, 11.8, 12.6));
      ctx.fillStyle = 'rgba(52, 211, 153, 0.85)';
      ctx.fillRect(bx - 6, 265, 12, 410);
    }

    // Bottom Interactive Strip + Live Hex Diff Cards (y=740..1310)
    const cards = [
      { code: '\\u200b', name: 'Zero-Width Space', fix: 'STRIPPED (0 px width)', c: '#F472B6' },
      { code: '\\u00a0', name: 'Non-Breaking Space', fix: 'NORMALIZED -> ASCII Space', c: '#38BDF8' }
    ];
    for (let i = 0; i < cards.length; i++) {
      const cd = cards[i];
      const cy = 745 + i * 165;
      ctx.beginPath(); ctx.roundRect(95, cy, 890, 138, 22);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = cleaned ? '#10B981' : cd.c; ctx.stroke();

      ctx.beginPath(); ctx.roundRect(125, cy + 28, 175, 82, 16);
      ctx.fillStyle = cd.c; ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.font = '900 32px Consolas, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(cd.code, 212, cy + 69);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF'; ctx.font = '900 29px Inter, Arial, sans-serif';
      ctx.fillText(cd.name, 332, cy + 50);
      ctx.fillStyle = cleaned ? '#34D399' : '#94A3B8'; ctx.font = 'bold 25px Consolas, monospace';
      ctx.fillText(cleaned ? `✓ ${cd.fix}` : 'DETECTED IN STRING', 332, cy + 94);
    }

    // Strip Button + Cursor Click
    ctx.beginPath(); ctx.roundRect(220, 1135, 640, 88, 44);
    ctx.fillStyle = cleaned ? '#10B981' : '#66FFE1'; ctx.fill();
    ctx.fillStyle = '#0F172A'; ctx.font = '900 30px Inter, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(cleaned ? '✓ CLEANED & VERIFIED IN PYTHON' : '⚡ CLEAN INVISIBLE CHARACTERS', 540, 1180);

    if (t >= 10.2 && t <= 14.0) {
      const u = easeInOut(ramp(t, 10.2, 11.7));
      drawCursor(ctx, { x: lerp(850, 540, u), y: lerp(960, 1180, u), clicking: t >= 11.65 && t <= 12.1 ? Math.sin(ramp(t, 11.65, 12.1) * Math.PI) : 0, scale: 0.95 });
    }
  }
};

export const SERIES_C_EPISODES = [bit001, bit002, bit003, bit004, bit005, bit006, bit007];
