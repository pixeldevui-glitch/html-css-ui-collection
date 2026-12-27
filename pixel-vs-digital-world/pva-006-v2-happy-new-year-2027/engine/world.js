/**
 * PixelDev UI V2.0 — Digital Desktop City & Interactive Software Props
 * Draws parallax skyscrapers, desktop street grid, Folder obstacle, Browser slide-under gate,
 * crashing file stack, CAPTCHA mega-gate, and Wrong Password overlay.
 */

import { clamp, lerp, easeOutBack, easeOutBounce, mulberry32 } from './math.js';
import { drawLeggedCheckbox } from './rig.js';

export function drawDesktopSkyAndParallax(ctx, camX, w, h, t, gateMood = 'neutral') {
  // Deep midnight gradient sky
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#070C1E');
  bg.addColorStop(0.58, '#101C3D');
  bg.addColorStop(1, '#081024');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Dynamic ambient light wash depending on gate state (neutral/granted/denied)
  if (gateMood === 'granted') {
    const g = ctx.createRadialGradient(w * 0.55, h * 0.45, 40, w * 0.55, h * 0.45, 860);
    g.addColorStop(0, 'rgba(16, 185, 129, 0.25)');
    g.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  } else if (gateMood === 'denied') {
    const g = ctx.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.45, 900);
    g.addColorStop(0, 'rgba(239, 68, 68, 0.34)');
    g.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // Far Parallax Stars / Data Packets (0.08x)
  const rnd = mulberry32(4242);
  ctx.save();
  for (let i = 0; i < 48; i++) {
    const sx = ((rnd() * 2400 - camX * 0.08) % (w + 120) + w + 120) % (w + 120) - 60;
    const sy = 90 + rnd() * 760;
    const r = 1.5 + rnd() * 2.8;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(102, 255, 225, 0.55)' : 'rgba(148, 163, 184, 0.45)';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Far Skyline: UI Window Towers & Cloud Nodes (0.22x)
  const skyScroll = -camX * 0.22;
  const towers = [
    { ox: -520, w: 190, h: 420, c: '#15244A', accent: '#38BDF8', label: 'UI_OS' },
    { ox: -240, w: 230, h: 560, c: '#1B2D5C', accent: '#818CF8', label: 'CLOUD' },
    { ox: 80, w: 200, h: 470, c: '#142142', accent: '#2DD4BF', label: 'SHELL' },
    { ox: 390, w: 260, h: 620, c: '#1D3163', accent: '#F472B6', label: 'APPS' },
    { ox: 740, w: 210, h: 490, c: '#15264E', accent: '#38BDF8', label: 'AUTH' },
    { ox: 1050, w: 240, h: 580, c: '#1B2E60', accent: '#FBBF24', label: 'CORE' },
    { ox: 1380, w: 220, h: 440, c: '#142142', accent: '#34D399', label: 'NET' }
  ];

  const baseHorizon = 1280;
  ctx.save();
  for (const tw of towers) {
    const drawX = ((tw.ox + skyScroll + 2600) % 2100) - 420;
    const drawY = baseHorizon - tw.h;
    ctx.fillStyle = tw.c;
    ctx.beginPath();
    ctx.roundRect(drawX, drawY, tw.w, tw.h, [18, 18, 0, 0]);
    ctx.fill();

    // Window header bar
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(drawX, drawY, tw.w, 34);
    ctx.fillStyle = tw.accent;
    ctx.beginPath();
    ctx.arc(drawX + 20, drawY + 17, 5, 0, Math.PI * 2);
    ctx.fill();

    // Animated glowing data windows
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 3; col++) {
        if ((row + col + Math.floor(t * 0.6)) % 4 === 0) {
          ctx.fillStyle = 'rgba(102, 255, 225, 0.25)';
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.1)';
        }
        ctx.fillRect(drawX + 24 + col * 52, drawY + 58 + row * 56, 36, 28);
      }
    }
  }
  ctx.restore();

  // Midground Parallax App Icons & Wi-Fi / Battery Billboards (0.48x)
  const midScroll = -camX * 0.48;
  const icons = [
    { ox: -420, y: 860, color: '#0EA5E9', symbol: 'wifi' },
    { ox: 60, y: 800, color: '#A855F7', symbol: 'gear' },
    { ox: 520, y: 850, color: '#EC4899', symbol: 'music' },
    { ox: 980, y: 780, color: '#10B981', symbol: 'battery' }
  ];
  for (const ic of icons) {
    const ix = ((ic.ox + midScroll + 2600) % 1950) - 380;
    const iy = ic.y + Math.sin(t * 2 + ic.ox) * 10;
    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = '#0F1B38';
    ctx.strokeStyle = ic.color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(ix, iy, 108, 108, 26);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = ic.color;
    ctx.fillStyle = ic.color;
    ctx.lineWidth = 5;
    const cx = ix + 54;
    const cy = iy + 54;
    if (ic.symbol === 'wifi') {
      for (let k = 1; k <= 3; k++) {
        ctx.beginPath();
        ctx.arc(cx, cy + 16, k * 12, Math.PI * 1.2, Math.PI * 1.8);
        ctx.stroke();
      }
    } else if (ic.symbol === 'gear') {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.9);
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.stroke();
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        ctx.fillRect(Math.cos(a) * 20 - 5, Math.sin(a) * 20 - 5, 10, 10);
      }
      ctx.restore();
    } else if (ic.symbol === 'music') {
      ctx.beginPath();
      ctx.arc(cx - 10, cy + 14, 9, 0, Math.PI * 2);
      ctx.arc(cx + 14, cy + 8, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 2, cy + 14);
      ctx.lineTo(cx - 2, cy - 18);
      ctx.lineTo(cx + 22, cy - 22);
      ctx.lineTo(cx + 22, cy + 8);
      ctx.stroke();
    } else {
      ctx.strokeRect(cx - 22, cy - 12, 42, 24);
      ctx.fillRect(cx - 18, cy - 8, 26, 16);
      ctx.fillRect(cx + 20, cy - 6, 6, 12);
    }
    ctx.restore();
  }
}

/**
 * Draws the physical Desktop Floor Grid inside world coordinates.
 */
export function drawWorldFloor(ctx, groundY, camX) {
  const startX = camX - 1800;
  const width = 4800;

  // Taskbar / desktop surface
  const floorGrad = ctx.createLinearGradient(0, groundY, 0, groundY + 900);
  floorGrad.addColorStop(0, '#162447');
  floorGrad.addColorStop(0.18, '#0D1733');
  floorGrad.addColorStop(1, '#050A18');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(startX, groundY, width, 900);

  // Glowing horizon strip
  ctx.fillStyle = '#38BDF8';
  ctx.fillRect(startX, groundY - 3, width, 6);

  // Perspective grid lines scrolling cleanly with world space
  ctx.save();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.lineWidth = 3;
  const step = 160;
  const firstTick = Math.floor(startX / step) * step;
  for (let gx = firstTick; gx < startX + width; gx += step) {
    ctx.beginPath();
    ctx.moveTo(gx, groundY);
    ctx.lineTo(gx - 120, groundY + 520);
    ctx.stroke();
  }
  for (const ry of [70, 175, 310]) {
    ctx.beginPath();
    ctx.moveTo(startX, groundY + ry);
    ctx.lineTo(startX + width, groundY + ry);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draws desktop icons embedded along the street path during the chase.
 */
export function drawStreetProps(ctx, groundY, fileHitTime, t) {
  // 1) Giant Desktop Folder Obstacle at x = 220 (Pixel jumps cleanly over it!)
  drawFolderObstacle(ctx, 220, groundY);

  // 2) Open Floating Browser / System Alert Window at x = -340 (Pixel slides underneath!)
  drawSlideWindowObstacle(ctx, -340, groundY);

  // 3) Dead-end Trash / Recycle Boundary at x = -1010 (corners the Checkbox with clean margin!)
  drawRecycleWall(ctx, -1010, groundY);

  // 4) Stack of Digital Files at x = 620 (Pixel tumbles straight into them at t=14.55s!)
  drawFileStack(ctx, 620, groundY, fileHitTime, t);
}

function drawFolderObstacle(ctx, x, groundY) {
  const w = 168;
  const h = 135;
  const ink = '#0D1326';
  ctx.save();
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, groundY + 6, w * 0.52, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Folder back tab
  ctx.beginPath();
  ctx.roundRect(x, groundY - h - 22, 74, 34, 12);
  ctx.fillStyle = '#D97706';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // Folder body
  ctx.beginPath();
  ctx.roundRect(x, groundY - h, w, h, 16);
  ctx.fillStyle = '#FBBF24';
  ctx.fill();
  ctx.stroke();

  // Highlight stripe & label
  ctx.fillStyle = '#FEF3C7';
  ctx.fillRect(x + 14, groundY - h + 16, w - 28, 12);
  ctx.fillStyle = '#78350F';
  ctx.font = 'bold 24px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FILES', x + w / 2, groundY - 46);
  ctx.restore();
}

function drawSlideWindowObstacle(ctx, x, groundY) {
  const w = 260;
  const h = 186;
  const clearance = 148; // Generous headroom so Pixel's baseball slide passes completely clear!
  const topY = groundY - clearance - h;
  const ink = '#0D1326';

  ctx.save();
  // Laser/holo side pylons supporting the floating window
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 6;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(x + 16, topY + h);
  ctx.lineTo(x + 16, groundY);
  ctx.moveTo(x + w - 16, topY + h);
  ctx.lineTo(x + w - 16, groundY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Window body
  ctx.beginPath();
  ctx.roundRect(x, topY, w, h, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Window title bar
  ctx.beginPath();
  ctx.roundRect(x, topY, w, 40, [18, 18, 0, 0]);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + 22 + i * 18, topY + 20, 6, 0, Math.PI * 2);
    ctx.fillStyle = ['#EF4444', '#FBBF24', '#22C55E'][i];
    ctx.fill();
  }

  ctx.fillStyle = '#E2E8F0';
  ctx.font = 'bold 26px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SYSTEM.EXE', x + w / 2, topY + 96);

  // Subtle clearance bar warning
  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 20px Consolas, monospace';
  ctx.fillText('LOW CLEARANCE', x + w / 2, topY + 144);
  ctx.restore();
}

function drawRecycleWall(ctx, x, groundY) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x - 50, groundY - 220, 120, 220, 16);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#0D1326';
  ctx.stroke();
  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 22px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BIN', x + 10, groundY - 102);
  ctx.restore();
}

function drawFileStack(ctx, x, groundY, hitTime, t) {
  const sheets = [
    { w: 120, h: 28, c: '#38BDF8', label: 'DOCX' },
    { w: 112, h: 26, c: '#A855F7', label: 'JSON' },
    { w: 126, h: 28, c: '#34D399', label: 'IMG' },
    { w: 108, h: 26, c: '#F472B6', label: 'ZIP' },
    { w: 118, h: 26, c: '#FBBF24', label: 'PDF' }
  ];
  const age = hitTime > 0 ? Math.max(0, t - hitTime) : 0;
  const rnd = mulberry32(777);

  ctx.save();
  let curY = groundY;
  for (let i = 0; i < sheets.length; i++) {
    const sh = sheets[i];
    const spreadX = (rnd() - 0.5) * 280;
    const spreadAng = (rnd() - 0.5) * 2.4;
    const flyHeight = 90 + rnd() * 210;

    let sx = x + (i % 2 === 0 ? -4 : 4);
    let sy = curY - sh.h;
    let rot = 0;

    if (age > 0) {
      const u = clamp(age / 0.85, 0, 1);
      const bounce = Math.abs(Math.sin(u * Math.PI * 1.4)) * (1 - u);
      sx += spreadX * Math.min(1, age * 1.8);
      sy = lerp(sy, groundY - sh.h + 4, Math.min(1, age * 2.2)) - bounce * flyHeight * (i * 0.25 + 0.4);
      rot = spreadAng * Math.min(1, age * 2.4);
    }

    ctx.save();
    ctx.translate(sx, sy + sh.h / 2);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.roundRect(-sh.w / 2, -sh.h / 2, sh.w, sh.h, 8);
    ctx.fillStyle = sh.c;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#0D1326';
    ctx.stroke();

    ctx.fillStyle = '#0D1326';
    ctx.font = 'bold 16px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sh.label, 0, 1);
    ctx.restore();

    curY -= sh.h;
  }
  ctx.restore();
}

/**
 * Draws the Gigantic CAPTCHA Security Gate at worldX = 1020.
 * Supports vertical crash drop, hydraulic lift open (`openAmt`), slam shut, status screen,
 * and integrated Checkbox dock.
 */
export function drawCaptchaGate(ctx, g) {
  const {
    x = 1020,
    groundY = 1280,
    dropOffset = 0, // negative puts gate high above ground (crashing down)
    openLift = 0, // 0=closed blocking street, 1=lifted high so Robo walks under!
    status = 'prompt', // 'prompt' | 'granted' | 'denied'
    showDockedCheckbox = true,
    checkboxChecked = 0
  } = g;

  const gateW = 390;
  const gateH = 560;
  const pillarW = 46;
  const ink = '#0D1326';
  const doorBottomY = groundY + dropOffset - openLift * 290;
  const doorTopY = doorBottomY - gateH;

  ctx.save();

  // Outer Frame Pillars anchored on the ground (always stationary once landed)
  const frameDrop = Math.min(0, dropOffset);
  for (const side of [-1, 1]) {
    const px = x + side * (gateW / 2 - pillarW / 2) - pillarW / 2;
    ctx.beginPath();
    ctx.roundRect(px, groundY - 620 + frameDrop, pillarW, 620, 10);
    ctx.fillStyle = '#334155';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = ink;
    ctx.stroke();

    // Caution stripes on bottom base
    ctx.fillStyle = status === 'denied' ? '#EF4444' : status === 'granted' ? '#10B981' : '#F59E0B';
    ctx.fillRect(px + 6, groundY - 46 + frameDrop, pillarW - 12, 34);
  }

  // Sliding Security Gate Door Panel
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x - gateW / 2 + 22, doorTopY, gateW - 44, gateH, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = status === 'granted' ? '#10B981' : status === 'denied' ? '#EF4444' : '#38BDF8';
  ctx.stroke();

  // Top Header Badge ("SECURITY CHECK")
  ctx.beginPath();
  ctx.roundRect(x - 138, doorTopY + 26, 276, 54, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 26px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CAPTCHA GATE', x, doorTopY + 54);

  // Upper metallic security slats (above interactive panel so Checkbox sits comfortably at hand height!)
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(x - 134, doorTopY + 98 + i * 38, 268, 22, 8);
    ctx.fill();
  }

  // Main Interactive Status Screen (at chest/arm height: y = doorTopY + 225..415)
  const scrX = x - 148;
  const scrY = doorTopY + 225;
  const scrW = 296;
  const scrH = 190;
  ctx.beginPath();
  ctx.roundRect(scrX, scrY, scrW, scrH, 18);
  ctx.fillStyle =
    status === 'granted' ? '#064E3B' : status === 'denied' ? '#7F1D1D' : '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle =
    status === 'granted' ? '#34D399' : status === 'denied' ? '#F87171' : '#CBD5E1';
  ctx.stroke();

  if (status === 'prompt') {
    // Classic clean "I'm not a robot" screen on the gate!
    if (showDockedCheckbox) {
      drawLeggedCheckbox(ctx, {
        x: scrX + 54,
        y: scrY + scrH / 2,
        size: 56,
        legsOut: 0,
        checked: checkboxChecked,
        cheekyEyes: false
      });
    } else {
      // Empty recessed checkbox socket showing it literally ran off!
      ctx.beginPath();
      ctx.roundRect(scrX + 26, scrY + scrH / 2 - 28, 56, 56, 12);
      ctx.fillStyle = '#CBD5E1';
      ctx.fill();
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 28px Inter, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("I'm not", scrX + 98, scrY + scrH / 2 - 14);
    ctx.fillText('a robot', scrX + 98, scrY + scrH / 2 + 22);
  } else if (status === 'granted') {
    ctx.fillStyle = '#6EE7B7';
    ctx.font = 'bold 34px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ACCESS', x, scrY + scrH / 2 - 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 38px Inter, Arial, sans-serif';
    ctx.fillText('GRANTED', x, scrY + scrH / 2 + 24);
  } else if (status === 'denied') {
    ctx.fillStyle = '#FCA5A5';
    ctx.font = 'bold 34px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ACCESS', x, scrY + scrH / 2 - 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 38px Inter, Arial, sans-serif';
    ctx.fillText('DENIED', x, scrY + scrH / 2 + 24);
  }

  // Lower base strip
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.roundRect(x - 134, doorTopY + 436, 268, 34, 8);
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

/**
 * Draws the final Password Window teaser & crisp animated Follow + Bell cue (26-28s).
 */
export function drawNextEpisodeTeaser(ctx, w, h, t) {
  if (t < 26.0) return;
  const u = clamp((t - 26.0) / 0.55, 0, 1);
  const dropY = lerp(-460, 140, easeOutBounce(u));

  ctx.save();
  // Password modal dropping in cleanly in upper sky (well above the Gate & clear of bottom 18%!)
  const mw = 680;
  const mh = 225;
  const mx = w / 2 - mw / 2;

  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 32;
  ctx.beginPath();
  ctx.roundRect(mx, dropY, mw, mh, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Window header
  ctx.beginPath();
  ctx.roundRect(mx, dropY, mw, 48, [28, 28, 0, 0]);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.fillStyle = '#FBBF24';
  ctx.font = 'bold 24px Consolas, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('AUTH_RESET.EXE', mx + 28, dropY + 32);

  // Main Next Episode text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 44px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NEXT: WRONG PASSWORD', w / 2, dropY + 114);

  // Masked password bar + pulsing red error
  ctx.beginPath();
  ctx.roundRect(mx + 64, dropY + 150, mw - 128, 50, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.strokeStyle = '#EF4444';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#FCA5A5';
  ctx.font = 'bold 28px Consolas, monospace';
  ctx.fillText('••••••••••  [ERROR]', w / 2, dropY + 183);

  // Subtle animated Follow + Bell cue cleanly spaced below card (clear of Gate & text!)
  const cueU = clamp((t - 26.5) / 0.4, 0, 1);
  if (cueU > 0) {
    const scale = easeOutBack(cueU);
    const bellRot = Math.sin((t - 26.5) * 18) * 0.24 * Math.max(0, 1 - (t - 26.5) * 0.9);
    ctx.save();
    ctx.translate(w / 2, dropY + mh + 54);
    ctx.scale(scale, scale);

    ctx.beginPath();
    ctx.roundRect(-200, -32, 400, 64, 32);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();

    // Mini Bell vector icon cleanly left of label
    ctx.save();
    ctx.translate(-150, 0);
    ctx.rotate(bellRot);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(0, -3, 12, Math.PI, 0);
    ctx.lineTo(15, 10);
    ctx.lineTo(-15, 10);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 13, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 26px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FOLLOW FOR PART 2', 18, 2);
    ctx.restore();
  }

  ctx.restore();
}
