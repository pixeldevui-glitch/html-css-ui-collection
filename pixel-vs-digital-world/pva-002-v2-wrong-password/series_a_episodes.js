/**
 * PixelDev UI V2.0 — Series A: PIXEL VS DIGITAL WORLD (6 New Episodes: Dec 28 -> Jan 02)
 * Every episode exports: { id, date, slotDir, folderSlug, title, fps, durationSec, thumbTime,
 *   repoTarget, nextHook, metadata, audioEvents, draw(ctx, t) }
 * Uses the shared articulated IK Character Rig (Pixel, Byte, Robo, Bug, Cursor) & Parallax City.
 */

import {
  clamp, lerp, ramp, easeInOut, easeOutCubic, easeInCubic, easeOutBack, easeOutBounce
} from './engine/math.js';
import {
  computeWorldLockedGait, drawGroundShadow, drawPixel, drawByte, drawRobo, drawBug, drawCursor
} from './engine/rig.js';
import { DeterministicVFX, drawSpeedLines } from './engine/particles.js';
import { drawDesktopSkyAndParallax, drawWorldFloor } from './engine/world.js';

const W = 1080;
const H = 1920;
const GROUND_Y = 1280;

function drawHookPill(ctx, t, text, accent = '#FF7A1A') {
  if (t > 2.6) return;
  const alpha = 1 - ramp(t, 2.15, 2.6);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 330, 162, 660, 74, 37);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = accent;
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 34px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2, 200);
  ctx.restore();
}

function drawNextTeaserCard(ctx, t, startT, titleText, subText, accent = '#F59E0B') {
  if (t < startT) return;
  const u = clamp((t - startT) / 0.55, 0, 1);
  const dropY = lerp(-420, 145, easeOutBounce(u));
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(W / 2 - 330, dropY, 660, 210, 26);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = accent;
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.font = 'bold 22px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('COMING NEXT — 08:00 AM', W / 2, dropY + 46);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 42px Inter, Arial, sans-serif';
  ctx.fillText(titleText, W / 2, dropY + 110);

  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 25px Inter, Arial, sans-serif';
  ctx.fillText(subText, W / 2, dropY + 165);
  ctx.restore();
}

// ============================================================================
// EPISODE PVA-002-V2 (2026-12-28): WRONG PASSWORD! (Continues PVA-001-V2)
// ============================================================================
const pva002Vfx = new DeterministicVFX();
pva002Vfx.addSparks(1.1, 790, GROUND_Y - 280, 12, '#EF4444', 201);
pva002Vfx.addDustBurst(1.1, 560, GROUND_Y, 10, -1, 202);
pva002Vfx.addSparks(9.6, 790, GROUND_Y - 280, 16, '#EF4444', 203);
pva002Vfx.addImpactStar(13.8, 760, GROUND_Y - 250, '#FACC15');
pva002Vfx.addDustBurst(15.5, 520, GROUND_Y, 14, -1, 204);

const pva002 = {
  id: 'PVA-002-V2',
  date: '2026-12-28',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-002-v2-wrong-password',
  title: 'Wrong Password Ruined Everything! 😤',
  altTitles: [
    'Wrong Password... New Password Cannot Be Old Password! 🤦',
    'Locked Out For 9,999 Seconds + 1% Battery Panic!',
    'Every Password Reset Screen Be Like This! 😂'
  ],
  fps: 60,
  durationSec: 25.0,
  thumbTime: 10.2,
  nextHook: 'LAST 1% BATTERY',
  desc: 'Right after failing the CAPTCHA gate, Pixel faces the AUTH_RESET password vault — only for the system to reject every single password including "cannot be the same as old password", before dropping his battery to a blinking 1%!',
  hashtags: '#StickmanAnimation #TechHumor #CreativeCoding #Shorts #PixelDevUI',
  keywords: 'wrong password funny animation, pixel vs digital world, stickman comedy coding, html5 canvas rig',
  pinnedComment: 'Admit it — we have ALL hit "new password cannot be the same as old password" at least once! 😂 Part 3 (Last 1%) drops tomorrow!',
  igOpening: 'Wait until it rejects his NEW password... 🤦‍♂️😂',
  fbQuestion: 'What is the funniest password rule error you have ever seen?',
  audioEvents: [
    { kind: 'step', t: 0.1 }, { kind: 'step', t: 0.32 }, { kind: 'step', t: 0.54 },
    { kind: 'click', t: 0.85 }, { kind: 'error', t: 1.1 }, { kind: 'whoosh', t: 2.4 },
    { kind: 'click', t: 4.5 }, { kind: 'pop', t: 5.2, f0: 400, f1: 720 },
    { kind: 'click', t: 6.8 }, { kind: 'click', t: 7.4 }, { kind: 'click', t: 8.1 },
    { kind: 'error', t: 9.6 }, { kind: 'impact', t: 13.8 }, { kind: 'glitch', t: 15.6 },
    { kind: 'error', t: 18.5 }, { kind: 'bell', t: 22.8 }
  ],
  draw(ctx, t) {
    const mood = (t > 1.0 && t < 3.0) || (t > 9.5 && t < 17.5) || t > 18.5 ? 'denied' : 'neutral';
    const camX = t < 3.5 ? lerp(420, 650, easeOutCubic(ramp(t, 0, 1.4))) :
                 t < 15.0 ? 660 : lerp(660, 560, easeInOut(ramp(t, 15.0, 18.0)));
    const zoom = t < 4.0 ? lerp(0.95, 1.1, ramp(t, 1.5, 4.0)) :
                 t < 16.5 ? 1.1 : lerp(1.1, 1.28, ramp(t, 18.0, 21.0));
    let shake = 0;
    if ((t > 1.1 && t < 1.4) || (t > 9.6 && t < 10.0) || (t > 13.8 && t < 14.2)) {
      shake = Math.sin(t * 95) * 18;
    }

    drawDesktopSkyAndParallax(ctx, camX + shake, W, H, t, mood);

    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(zoom, zoom);
    ctx.translate(-(camX + shake), -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Giant AUTH_RESET.EXE Security Vault Wall at x = 830
    const vx = 830;
    const vy = GROUND_Y - 560;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(vx - 190, vy, 380, 560, 26);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.strokeStyle = mood === 'denied' ? '#EF4444' : '#F59E0B';
    ctx.stroke();

    // Screen content on vault
    ctx.beginPath();
    ctx.roundRect(vx - 155, vy + 90, 310, 250, 18);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = mood === 'denied' ? '#F87171' : '#38BDF8';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FBBF24';
    ctx.font = 'bold 24px Consolas, monospace';
    ctx.fillText('AUTH_RESET.EXE', vx, vy + 54);

    if (t < 4.5) {
      ctx.fillStyle = t > 1.1 ? '#FCA5A5' : '#E2E8F0';
      ctx.font = 'bold 28px Inter, Arial, sans-serif';
      ctx.fillText(t > 1.1 ? 'WRONG PASSWORD!' : 'ENTER PASSWORD', vx, vy + 165);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(vx - 120, vy + 210, 240, 54);
      ctx.fillStyle = t > 1.1 ? '#EF4444' : '#38BDF8';
      ctx.font = 'bold 26px Consolas, monospace';
      ctx.fillText(t > 1.1 ? 'LOCKED [X]' : '••••••••', vx, vy + 245);
    } else if (t < 9.6) {
      ctx.fillStyle = '#66FFE1';
      ctx.font = 'bold 24px Inter, Arial, sans-serif';
      ctx.fillText('CREATE NEW PASSWORD', vx, vy + 150);
      const dots = Math.min(10, Math.floor(Math.max(0, t - 6.2) * 3.5));
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(vx - 125, vy + 195, 250, 56);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 30px Consolas, monospace';
      ctx.fillText('•'.repeat(dots) || 'TYPE...', vx, vy + 232);
    } else if (t < 15.8) {
      ctx.fillStyle = '#FCA5A5';
      ctx.font = '900 24px Inter, Arial, sans-serif';
      ctx.fillText('CANNOT BE SAME', vx, vy + 168);
      ctx.fillText('AS OLD PASSWORD!', vx, vy + 206);
      ctx.fillStyle = '#EF4444';
      ctx.font = 'bold 22px Consolas, monospace';
      ctx.fillText('TRY AGAIN IN 9999s', vx, vy + 272);
    } else {
      ctx.fillStyle = '#EF4444';
      ctx.font = '900 32px Inter, Arial, sans-serif';
      ctx.fillText('LOCKED: 9999s', vx, vy + 195);
      ctx.fillStyle = '#FCA5A5';
      ctx.font = 'bold 22px Consolas, monospace';
      ctx.fillText('OUT OF RETRIES', vx, vy + 250);
    }
    ctx.restore();

    // Blinking Red 1% Battery HUD appearing overhead at t >= 17.5s!
    if (t >= 17.5) {
      const drop = easeOutBounce(ramp(t, 17.5, 18.2));
      const by = lerp(GROUND_Y - 780, GROUND_Y - 460, drop);
      const blinkOn = Math.sin((t - 17.5) * 14) > -0.2;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(410, by, 180, 74, 14);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = blinkOn ? '#EF4444' : '#7F1D1D';
      ctx.stroke();
      ctx.fillStyle = blinkOn ? '#EF4444' : '#991B1B';
      ctx.fillRect(424, by + 16, 16, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 30px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('1% BAT!', 520, by + 48);
      ctx.restore();
    }

    // Pixel acting
    let px = 480;
    let py = GROUND_Y - 118;
    let pFacing = 1;
    let torso = 0.08;
    let brow = 'determined';
    let mouth = 'grin';
    let eyeScale = 1;
    let armL = null;
    let armR = null;
    let footL = { x: px - 24, y: GROUND_Y };
    let footR = { x: px + 24, y: GROUND_Y };

    if (t < 0.75) {
      px = lerp(240, 560, easeOutCubic(ramp(t, 0, 0.75)));
      const g = computeWorldLockedGait(px, GROUND_Y, 90, 44, 1);
      footL = g.leftFoot; footR = g.rightFoot; py = GROUND_Y - 118 + g.bobY;
    } else if (t < 2.2) {
      px = t < 1.15 ? 560 : lerp(560, 490, easeOutCubic(ramp(t, 1.15, 1.6)));
      footL = { x: px - 26, y: GROUND_Y }; footR = { x: px + 26, y: GROUND_Y };
      armR = t < 1.2 ? { x: 645, y: GROUND_Y - 220 } : { x: px + 44, y: py - 50 };
      brow = t > 1.1 ? 'shock' : 'curious';
      mouth = t > 1.1 ? 'gasp' : 'flat';
      torso = t > 1.1 ? -0.25 : 0.14;
    } else if (t < 9.5) {
      px = 530;
      footL = { x: px - 24, y: GROUND_Y }; footR = { x: px + 24, y: GROUND_Y };
      const typeTap = Math.sin(t * 24) * 18;
      armL = { x: 635, y: GROUND_Y - 210 + typeTap };
      armR = { x: 650, y: GROUND_Y - 210 - typeTap };
      brow = t > 5.0 ? 'smug' : 'curious';
      mouth = t > 5.0 ? 'smug' : 'flat';
      torso = 0.2;
    } else if (t < 15.8) {
      // Rage shake & pounding wall!
      px = 550;
      footL = { x: px - 28, y: GROUND_Y }; footR = { x: px + 28, y: GROUND_Y };
      const pound = Math.sin(t * 22) * 32;
      armL = { x: 640 + pound, y: GROUND_Y - 215 - pound * 0.4 };
      armR = { x: 640 - pound, y: GROUND_Y - 205 + pound * 0.4 };
      brow = 'determined';
      mouth = 'shock';
      eyeScale = 1.3;
      torso = 0.3;
    } else {
      // Slumps defeated -> notices 1% blinking battery above & widens eyes!
      px = 500;
      footL = { x: px - 24, y: GROUND_Y }; footR = { x: px + 24, y: GROUND_Y };
      pFacing = t > 19.5 ? 0 : 1;
      brow = t > 18.2 ? 'shock' : 'dazed';
      mouth = t > 18.2 ? 'shock' : 'wavy';
      eyeScale = t > 18.2 ? 1.45 : 1.05;
      armL = { x: px - 42, y: py + 10 };
      armR = { x: px + 42, y: py + 10 };
    }

    drawGroundShadow(ctx, px, GROUND_Y, 0, 54);
    drawPixel(ctx, {
      x: px, y: py, groundY: GROUND_Y, facing: pFacing, torsoTilt: torso,
      footLTarget: footL, footRTarget: footR, armLTarget: armL, armRTarget: armR,
      browType: brow, mouthType: mouth, eyeScale, eyeLookY: t > 17.6 && t < 19.5 ? -0.75 : 0
    });

    pva002Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'HE FORGOT HIS PASSWORD...', '#F59E0B');
    drawNextTeaserCard(ctx, t, 21.8, 'NEXT: LAST 1% BATTERY', 'Can he reach the charger before shutdown?', '#EF4444');
  }
};

// ============================================================================
// EPISODE PVA-003-V2 (2026-12-29): LAST 1% SURVIVAL!
// ============================================================================
const pva003Vfx = new DeterministicVFX();
pva003Vfx.addSparks(3.2, 760, GROUND_Y - 120, 14, '#FACC15', 301);
pva003Vfx.addDustBurst(8.8, 520, GROUND_Y, 12, 1, 302);
pva003Vfx.addSparks(13.5, 860, GROUND_Y - 190, 16, '#EC4899', 303);

const pva003 = {
  id: 'PVA-003-V2',
  date: '2026-12-29',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-003-v2-last-one-percent',
  title: '1% Battery vs Giant Pop-Up Ad! ⚡',
  altTitles: [
    'When You Need A Charger At 1%... And An Ad Drops! 🔋',
    'How Did 1% Battery Last This Long?!',
    'Pixel Outruns Low Power Warning! ⚡'
  ],
  fps: 60,
  durationSec: 24.0,
  thumbTime: 13.8,
  nextHook: 'SKIP AD CHAOS',
  desc: 'With his world battery stuck at a blinking 1%, Pixel sprints across the desktop carrying a glowing charging plug — until a massive POP-UP AD blocks the wall socket and forces a chaotic dodge battle!',
  hashtags: '#StickmanAnimation #BatteryLow #CreativeCoding #Shorts #PixelDevUI',
  keywords: '1 percent battery meme animation, popup ad vs stickman, pixel vs digital world, html5 canvas',
  pinnedComment: 'Why does 1% battery always feel faster or slower depending on how close the charger is?! ⚡ Next: Skip Ad Chaos!',
  igOpening: '1% battery... and the outlet spawns a POP-UP AD?! ⚡😂',
  fbQuestion: 'How long has your phone ever survived on 1%?',
  audioEvents: [
    { kind: 'step', t: 0.1 }, { kind: 'step', t: 0.34 }, { kind: 'step', t: 0.58 },
    { kind: 'step', t: 1.0 }, { kind: 'impact', t: 3.15 }, { kind: 'error', t: 3.4 },
    { kind: 'whoosh', t: 7.2 }, { kind: 'step', t: 8.9 }, { kind: 'click', t: 13.5 },
    { kind: 'glitch', t: 16.5 }, { kind: 'chime', t: 19.6 }, { kind: 'bell', t: 21.8 }
  ],
  draw(ctx, t) {
    const dimMode = t < 19.5 && (Math.sin(t * 9) > 0.2 || t < 3.0) ? 'denied' : t >= 19.5 ? 'granted' : 'neutral';
    const camX = t < 5.0 ? lerp(250, 720, easeOutCubic(ramp(t, 0, 2.5))) :
                 t < 15.0 ? 740 : lerp(740, 810, ramp(t, 15.0, 19.5));
    const zoom = t < 6.0 ? 1.0 : t < 17.5 ? 1.08 : 1.18;

    drawDesktopSkyAndParallax(ctx, camX, W, H, t, dimMode);

    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(zoom, zoom);
    ctx.translate(-camX, -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Wall Socket Pillar at x = 960
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(910, GROUND_Y - 340, 140, 340, 18);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = t >= 19.5 ? '#10B981' : '#38BDF8';
    ctx.stroke();
    // Socket holes
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.roundRect(940, GROUND_Y - 220, 80, 96, 16);
    ctx.fill();
    ctx.fillStyle = t >= 19.5 ? '#34D399' : '#FACC15';
    ctx.fillRect(960, GROUND_Y - 190, 12, 34);
    ctx.fillRect(988, GROUND_Y - 190, 12, 34);
    ctx.restore();

    // Giant Pop-Up Ad Gate dropping at t=3.15s blocking the socket until t=19.2s!
    if (t >= 2.8 && t < 19.8) {
      const drop = t < 3.25 ? lerp(-900, 0, easeInCubic(ramp(t, 2.8, 3.25))) :
                   t > 18.8 ? lerp(0, -900, easeInCubic(ramp(t, 18.8, 19.8))) : 0;
      const adX = t > 13.5 ? 770 + Math.sin((t - 13.5) * 14) * 18 : 770;
      const adY = GROUND_Y - 420 + drop;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(adX - 180, adY, 360, 290, 20);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#EC4899';
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(adX - 180, adY, 360, 48, [20, 20, 0, 0]);
      ctx.fillStyle = '#BE185D';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 22px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SPONSORED POP-UP AD', adX, adY + 32);

      ctx.fillStyle = '#FDE047';
      ctx.font = '900 34px Inter, Arial, sans-serif';
      ctx.fillText('BUY PRO POWER!', adX, adY + 135);

      // Taunting floating [SKIP AD ->] button inside the popup!
      const btnOffX = t > 13.5 ? Math.sin(t * 20) * 85 : 0;
      const btnOffY = t > 13.5 ? Math.cos(t * 16) * 28 : 0;
      ctx.beginPath();
      ctx.roundRect(adX - 85 + btnOffX, adY + 185 + btnOffY, 170, 56, 12);
      ctx.fillStyle = '#38BDF8';
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 24px Inter, Arial, sans-serif';
      ctx.fillText('SKIP AD >>', adX + btnOffX, adY + 221 + btnOffY);
      ctx.restore();
    }

    // Pixel carrying golden plug cord!
    let px = lerp(120, 540, easeOutCubic(ramp(t, 0, 2.8)));
    if (t >= 3.2 && t < 13.5) px = lerp(540, 480, ramp(t, 3.2, 5.0)) + Math.sin(t * 6) * 20;
    else if (t >= 13.5 && t < 18.8) px = lerp(480, 680, ramp(t, 13.5, 16.0));
    else if (t >= 18.8) px = lerp(680, 820, easeOutCubic(ramp(t, 18.8, 19.6)));

    const walking = t < 2.8 || (t >= 13.5 && t < 19.6);
    const gait = walking ? computeWorldLockedGait(px, GROUND_Y, 88, 46, 1) : null;
    const py = walking ? GROUND_Y - 118 + gait.bobY : GROUND_Y - 116;

    const handPlugX = t >= 19.5 ? 930 : px + 56;
    const handPlugY = t >= 19.5 ? GROUND_Y - 172 : py - 34;

    // Glowing yellow charging plug held by Pixel!
    ctx.save();
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(px - 40, GROUND_Y - 12);
    ctx.quadraticCurveTo(px, GROUND_Y - 40, handPlugX, handPlugY);
    ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.roundRect(handPlugX - 10, handPlugY - 14, 28, 28, 6);
    ctx.fill();
    ctx.restore();

    drawGroundShadow(ctx, px, GROUND_Y, 0, 54);
    drawPixel(ctx, {
      x: px, y: py, groundY: GROUND_Y, facing: 1,
      torsoTilt: t > 3.2 && t < 13.5 ? -0.18 : 0.25,
      footLTarget: gait ? gait.leftFoot : { x: px - 24, y: GROUND_Y },
      footRTarget: gait ? gait.rightFoot : { x: px + 24, y: GROUND_Y },
      armRTarget: { x: handPlugX, y: handPlugY },
      browType: t >= 19.5 ? 'smug' : t > 3.15 ? 'shock' : 'determined',
      mouthType: t >= 19.5 ? 'grin' : t > 3.15 ? 'pant' : 'grin',
      sweatDrops: t > 3.2 && t < 19.2 ? 2 : 0
    });

    // Battery HUD overhead
    const pct = t >= 19.6 ? Math.min(100, Math.round(lerp(1, 28, ramp(t, 19.6, 21.5)))) : 1;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(camX - 120, 420, 240, 62, 16);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = t >= 19.6 ? '#10B981' : '#EF4444';
    ctx.stroke();
    ctx.fillStyle = t >= 19.6 ? '#34D399' : '#EF4444';
    ctx.font = '900 28px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(t >= 19.6 ? `CHARGING: ${pct}%` : 'BATTERY: 1%', camX, 461);
    ctx.restore();

    pva003Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'REACH THE CHARGER AT 1%!', '#EF4444');
    drawNextTeaserCard(ctx, t, 21.0, 'NEXT: SKIP AD CHAOS', 'Can Pixel & Byte corner a runaway Skip button?', '#EC4899');
  }
};

// ============================================================================
// EPISODE PVA-004-V2 (2026-12-30): SKIP AD CHAOS! (Advance 2027 Hype)
// ============================================================================
const pva004Vfx = new DeterministicVFX();
pva004Vfx.addSparks(7.8, 720, GROUND_Y - 220, 12, '#38BDF8', 401);
pva004Vfx.addImpactStar(15.2, 680, GROUND_Y - 200, '#FACC15');
pva004Vfx.addImpactStar(19.5, 580, GROUND_Y - 120, '#38BDF8');
pva004Vfx.addDustBurst(19.5, 580, GROUND_Y, 18, -1, 402);

const pva004 = {
  id: 'PVA-004-V2',
  date: '2026-12-30',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-004-v2-skip-ad-chaos',
  title: 'Pixel & Byte Trap A Runaway Skip Ad Button! 😂',
  altTitles: [
    'Even The Mouse Cursor Helped Catch This Skip Ad Button!',
    'When [SKIP AD] Refuses To Let You Click It...',
    '2027 Is Loading... Just Click Skip Ad First!'
  ],
  fps: 60,
  durationSec: 25.0,
  thumbTime: 15.2,
  nextHook: 'INFINITE UPDATE',
  desc: 'Pixel and his best friend Byte team up with the giant mouse Cursor to trap a dodging [SKIP AD] button next to an upcoming 2027 billboard — only to accidentally trigger a giant SYSTEM UPDATE 2027 drop!',
  hashtags: '#StickmanAnimation #SkipAd #CreativeCoding #Shorts #PixelDevUI',
  keywords: 'skip ad comedy animation, stickman cursor teamup, 2027 countdown hype, html5 canvas rig',
  pinnedComment: 'Why does the Skip Ad button ALWAYS dodge right as your thumb taps?! 😂 Next episode drops tomorrow on New Year Eve: Infinite Update!',
  igOpening: 'Wait for Cursor to clamp this dodging Skip Ad button... 🖱️😂',
  fbQuestion: 'Do you wait 5 seconds or mash where Skip Ad is about to spawn?',
  audioEvents: [
    { kind: 'step', t: 0.12 }, { kind: 'step', t: 0.35 }, { kind: 'whoosh', t: 2.0 },
    { kind: 'pop', t: 3.5, f0: 500, f1: 920 }, { kind: 'pop', t: 6.2, f0: 520, f1: 960 },
    { kind: 'whoosh', t: 8.5 }, { kind: 'click', t: 12.2 }, { kind: 'click', t: 15.2 },
    { kind: 'whoosh', t: 18.6 }, { kind: 'impact', t: 19.5 }, { kind: 'bell', t: 22.8 }
  ],
  draw(ctx, t) {
    const camX = t < 16.5 ? lerp(360, 620, ramp(t, 0, 12.0)) : 600;
    const zoom = t < 17.5 ? 1.0 : 0.94;
    let shake = t > 19.5 && t < 19.95 ? Math.sin(t * 95) * 24 : 0;

    drawDesktopSkyAndParallax(ctx, camX + shake, W, H, t, 'neutral');
    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(zoom, zoom);
    ctx.translate(-(camX + shake), -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Advance New Year Billboard on plaza: "2027 LOADING SOON..."
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(740, GROUND_Y - 480, 290, 210, 20);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    ctx.fillStyle = '#66FFE1';
    ctx.font = 'bold 24px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SYSTEM CALENDAR', 885, GROUND_Y - 432);
    ctx.fillStyle = '#FACC15';
    ctx.font = '900 34px Inter, Arial, sans-serif';
    ctx.fillText('2027 SOON!', 885, GROUND_Y - 375);
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 20px Inter, Arial, sans-serif';
    ctx.fillText('PREPARE UPGRADE', 885, GROUND_Y - 325);
    ctx.restore();

    // Floating [SKIP AD] Button dodging until Cursor grabs it at 12.2s and Pixel+Byte click it at 15.2s!
    if (t < 15.6) {
      let bx = 660;
      let by = GROUND_Y - 260;
      if (t < 12.2) {
        bx = 580 + Math.sin(t * 3.4) * 210;
        by = GROUND_Y - 250 - Math.abs(Math.cos(t * 4.8)) * 180;
      } else {
        bx = 680;
        by = GROUND_Y - 220;
      }
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(bx - 95, by - 34, 190, 68, 16);
      ctx.fillStyle = t >= 15.0 ? '#10B981' : '#EC4899';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#0D1326';
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 28px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SKIP AD [X]', bx, by + 2);
      ctx.restore();

      // Giant Cursor swoops down to clamp Skip Ad (10.5..15.6s)!
      if (t > 10.5) {
        const cx = lerp(960, bx + 42, easeOutCubic(ramp(t, 10.5, 12.2)));
        const cy = lerp(420, by - 30, easeOutCubic(ramp(t, 10.5, 12.2)));
        drawCursor(ctx, {
          x: cx, y: cy, grabbing: t >= 12.2,
          clicking: t > 12.2 && t < 12.6 ? ramp(t, 12.2, 12.6) : 0
        });
      }
    }

    // Giant "UPDATE 2027" Crates crashing onto screen at t=18.8..19.5s!
    if (t >= 18.6) {
      const uy = lerp(-800, GROUND_Y - 340, easeInCubic(ramp(t, 18.6, 19.5)));
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(390, uy, 420, 340, 26);
      ctx.fillStyle = '#1E293B';
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#38BDF8';
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 38px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SYSTEM UPDATE 2027', 600, uy + 115);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(440, uy + 165, 320, 44);
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(444, uy + 169, 44, 36);
      ctx.fillStyle = '#66FFE1';
      ctx.font = 'bold 26px Consolas, monospace';
      ctx.fillText('INSTALLING... 1%', 600, uy + 255);
      ctx.restore();
    }

    // Pixel (left/chase) + Byte (blue friend right!)
    const px = t < 12.5 ? lerp(180, 510, ramp(t, 0, 12.0)) : t > 19.4 ? 320 : 540;
    const bxChar = t < 12.5 ? lerp(920, 740, ramp(t, 4.0, 12.0)) : t > 19.4 ? 860 : 740;

    const gP = t < 12.5 ? computeWorldLockedGait(px, GROUND_Y, 92, 46, 1) : null;
    drawGroundShadow(ctx, px, GROUND_Y, 0, 52);
    drawPixel(ctx, {
      x: px, y: gP ? GROUND_Y - 118 + gP.bobY : GROUND_Y - 118,
      groundY: GROUND_Y, facing: 1,
      footLTarget: gP ? gP.leftFoot : { x: px - 24, y: GROUND_Y },
      footRTarget: gP ? gP.rightFoot : { x: px + 24, y: GROUND_Y },
      armRTarget: t > 14.2 && t < 15.6 ? { x: 640, y: GROUND_Y - 220 } : null,
      browType: t > 19.4 ? 'shock' : 'determined',
      mouthType: t > 19.4 ? 'shock' : 'grin'
    });

    if (t >= 3.5) {
      drawGroundShadow(ctx, bxChar, GROUND_Y, 0, 52);
      drawByte(ctx, {
        x: bxChar, y: GROUND_Y - 118, groundY: GROUND_Y, facing: -1,
        footLTarget: { x: bxChar - 24, y: GROUND_Y },
        footRTarget: { x: bxChar + 24, y: GROUND_Y },
        armLTarget: t > 14.2 && t < 15.6 ? { x: 700, y: GROUND_Y - 220 } : null,
        browType: t > 19.4 ? 'shock' : 'smug',
        mouthType: t > 19.4 ? 'gasp' : 'grin'
      });
    }

    pva004Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'TRY CLICKING THIS SKIP BUTTON!', '#EC4899');
    drawNextTeaserCard(ctx, t, 21.8, 'NEXT: INFINITE UPDATE', 'Stuck at 99% right before Midnight!', '#38BDF8');
  }
};

// ============================================================================
// EPISODE PVA-005-V2 (2026-12-31): INFINITE UPDATE AT 11:59 PM! (NYE Special Build-Up)
// ============================================================================
const pva005Vfx = new DeterministicVFX();
pva005Vfx.addSparks(8.5, 580, GROUND_Y - 220, 14, '#38BDF8', 501);
pva005Vfx.addSparks(14.5, 790, GROUND_Y - 230, 18, '#A855F7', 502);
pva005Vfx.addDustBurst(19.0, 540, GROUND_Y, 16, 1, 503);

const pva005 = {
  id: 'PVA-005-V2',
  date: '2026-12-31',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-005-v2-infinite-update',
  title: 'Stuck At 99% Right Before Midnight! 😭',
  altTitles: [
    '99% Update Bar vs Pixel, Byte & Robo on New Year Eve!',
    'A Purple Digital Bug Stole The Last 1% Before 2027!',
    'Why Does 99% Take Forever?! ⏳😂'
  ],
  fps: 60,
  durationSec: 25.0,
  thumbTime: 14.8,
  nextHook: 'HAPPY NEW YEAR 2027!',
  desc: 'With only seconds left in 2026, Pixel, Byte, and Robo push and pull a frozen 99% System Update bar — until mischievous Bug sneaks out and steals the final 1% block just before midnight!',
  hashtags: '#NewYearEve #StickmanAnimation #CreativeCoding #Shorts #PixelDevUI',
  keywords: '99 percent update meme, new year eve animation, bug steals 1 percent, stickman vs digital world',
  pinnedComment: 'Happy New Year Eve! 🎉 Can Pixel & Byte catch that Bug before midnight tomorrow?! Subscribe for tomorrow morning’s 2027 Finale!',
  igOpening: '99% at 11:59 PM... and THIS Bug steals the last 1%?! ⏳👾',
  fbQuestion: 'What is the longest you have ever waited on a 99% loading screen?',
  audioEvents: [
    { kind: 'step', t: 0.2 }, { kind: 'step', t: 0.5 }, { kind: 'whoosh', t: 3.0 },
    { kind: 'click', t: 6.2 }, { kind: 'servo', t: 7.0 }, { kind: 'glitch', t: 10.5 },
    { kind: 'pop', t: 14.2, f0: 320, f1: 880 }, { kind: 'tiny_step', t: 15.0 },
    { kind: 'tiny_step', t: 15.3 }, { kind: 'error', t: 18.2 }, { kind: 'bell', t: 22.8 }
  ],
  draw(ctx, t) {
    const camX = t < 15.0 ? 540 : lerp(540, 620, ramp(t, 15.0, 20.0));
    const zoom = 1.0;

    drawDesktopSkyAndParallax(ctx, camX, W, H, t, t > 14.5 ? 'denied' : 'neutral');
    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(zoom, zoom);
    ctx.translate(-camX, -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Midnight Clock Banner overhead: 23:59:51 -> 23:59:59!
    const secLeft = Math.min(59, 51 + Math.floor(t * 0.35));
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(350, GROUND_Y - 560, 380, 100, 22);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#FACC15';
    ctx.stroke();
    ctx.fillStyle = '#FDE047';
    ctx.font = '900 44px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`23:59:${secLeft}`, 540, GROUND_Y - 494);
    ctx.restore();

    // Giant Progress Bar 99% Panel at y = GROUND_Y - 300
    const barShake = t > 5.0 && t < 10.5 ? Math.sin(t * 48) * 6 : 0;
    const pct = t < 3.5 ? Math.min(99, Math.round(lerp(94, 99, ramp(t, 0, 3.0)))) : 99;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(230, GROUND_Y - 310 + barShake, 620, 140, 24);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.fillRect(264, GROUND_Y - 230 + barShake, 552, 38);
    // 99% fill! Missing final chunk stolen by Bug!
    const fillW = t > 14.5 ? 520 : 542;
    ctx.fillStyle = t > 14.5 ? '#EF4444' : '#38BDF8';
    ctx.fillRect(264, GROUND_Y - 230 + barShake, fillW, 38);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 30px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t > 14.5 ? '2027 UPDATE: 99% (CHUNK STOLEN!)' : `UPDATING TO 2027... ${pct}%`, 540, GROUND_Y - 262 + barShake);
    ctx.restore();

    // Pixel pushing left end (x=210), Byte pulling right end (x=870), Robo observing!
    drawGroundShadow(ctx, 210, GROUND_Y, 0, 48);
    drawPixel(ctx, {
      x: 205, y: GROUND_Y - 115, groundY: GROUND_Y, facing: 1,
      torsoTilt: t < 12.0 ? 0.36 : -0.15,
      footLTarget: { x: 175, y: GROUND_Y }, footRTarget: { x: 235, y: GROUND_Y },
      armRTarget: { x: 245, y: GROUND_Y - 235 },
      browType: t > 14.5 ? 'shock' : 'determined',
      mouthType: t > 14.5 ? 'shock' : 'pant'
    });

    drawGroundShadow(ctx, 875, GROUND_Y, 0, 48);
    drawByte(ctx, {
      x: 875, y: GROUND_Y - 115, groundY: GROUND_Y, facing: -1,
      torsoTilt: t < 12.0 ? 0.28 : 0.1,
      footLTarget: { x: 850, y: GROUND_Y }, footRTarget: { x: 905, y: GROUND_Y },
      armLTarget: { x: 835, y: GROUND_Y - 235 },
      browType: t > 14.5 ? 'shock' : 'determined',
      mouthType: t > 14.5 ? 'gasp' : 'pant'
    });

    drawGroundShadow(ctx, 540, GROUND_Y, 0, 56);
    drawRobo(ctx, {
      x: 540, groundY: GROUND_Y, facing: 1,
      eyeMode: t > 14.5 ? 'confused' : 'normal',
      ledMode: t > 14.5 ? 'idle' : 'granted',
      headTilt: t > 14.5 ? -0.18 : 0
    });

    // Purple BUG leaps out from bar at 14.2s holding glowing "1%" block & bolts right!
    if (t >= 14.0) {
      const bugX = lerp(780, 1180, ramp(t, 14.4, 20.5));
      const bugHop = t < 14.4 ? Math.sin(ramp(t, 14.0, 14.4) * Math.PI) * 140 : Math.abs(Math.sin(t * 16)) * 26;
      const bugY = t < 14.4 ? lerp(GROUND_Y - 220, GROUND_Y - 35, ramp(t, 14.0, 14.4)) : GROUND_Y - 35;
      drawBug(ctx, {
        x: bugX, y: bugY, hop: bugHop, walkPhase: t * 24, jitter: t, carryingText: '1%'
      });
    }

    pva005Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, '99% RIGHT BEFORE MIDNIGHT!', '#38BDF8');
    drawNextTeaserCard(ctx, t, 21.2, 'TOMORROW: 2027 FINALE!', 'Happy New Year Celebration — Bug Bust Incoming! 🎉', '#FACC15');
  }
};

// ============================================================================
// EPISODE PVA-006-V2 (2027-01-01): HAPPY NEW YEAR 2027! (Direct New Year Wish!)
// ============================================================================
const pva006Vfx = new DeterministicVFX();
pva006Vfx.addSparks(6.5, 540, GROUND_Y - 240, 20, '#FACC15', 601);
pva006Vfx.addImpactStar(10.8, 720, GROUND_Y - 120, '#F472B6');
pva006Vfx.addSparks(12.2, 540, GROUND_Y - 450, 32, '#34D399', 602);
pva006Vfx.addSparks(15.0, 320, GROUND_Y - 520, 28, '#38BDF8', 603);
pva006Vfx.addSparks(17.5, 760, GROUND_Y - 500, 28, '#FACC15', 604);

const pva006 = {
  id: 'PVA-006-V2',
  date: '2027-01-01',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-006-v2-happy-new-year-2027',
  title: 'Happy New Year 2027 From Pixel, Byte & Robo! 🎉',
  altTitles: [
    'Bug Tried To Cancel 2027... So Cursor Catapulted Pixel! 😂',
    'HAPPY NEW YEAR 2027! Pixel vs Glitch Bug Finale 🎆',
    'Welcome To 2027 — Bug-Free Coding Wishes From PixelDev UI!'
  ],
  fps: 60,
  durationSec: 25.0,
  thumbTime: 16.5,
  nextHook: 'WI-FI VS DATA',
  desc: 'Happy New Year 2027! When mischievous Bug tries jamming the New Year banner on "2026 ERROR", Pixel, Byte, Robo, and Cursor pull a hilarious catapult stunt to launch into a bright, firework-filled 2027!',
  hashtags: '#HappyNewYear2027 #StickmanAnimation #CreativeCoding #Shorts #PixelDevUI',
  keywords: 'happy new year 2027 coding animation, pixel vs digital world, stickman fireworks, html5 canvas',
  pinnedComment: 'Wishing every single developer, creator, and viewer a bug-free HAPPY NEW YEAR 2027! 🎉🚀 Next up tomorrow: Wi-Fi vs Mobile Data!',
  igOpening: 'Happy New Year 2027!! Wait until Cursor launches Pixel... 🎆😂',
  fbQuestion: 'What is ONE skill or project you want to build in 2027? Share below! 🚀',
  audioEvents: [
    { kind: 'glitch', t: 0.5 }, { kind: 'step', t: 1.4 }, { kind: 'whoosh', t: 4.5 },
    { kind: 'spring', t: 7.2 }, { kind: 'impact', t: 10.8 }, { kind: 'chime', t: 12.2 },
    { kind: 'firework', t: 13.0 }, { kind: 'firework', t: 15.0 }, { kind: 'firework', t: 17.4 },
    { kind: 'firework', t: 19.6 }, { kind: 'bell', t: 22.8 }
  ],
  draw(ctx, t) {
    const camX = 540;
    const zoom = t > 12.0 ? lerp(1.0, 0.94, ramp(t, 12.0, 14.0)) : 1.0;

    drawDesktopSkyAndParallax(ctx, camX, W, H, t, t >= 12.2 ? 'granted' : 'neutral');

    // Animated Celebration Fireworks in the sky after t >= 12.2s!
    if (t >= 12.2) {
      const bursts = [
        { cx: 280, cy: 480, t0: 12.5, color: '#FACC15' },
        { cx: 800, cy: 420, t0: 14.2, color: '#38BDF8' },
        { cx: 540, cy: 360, t0: 16.0, color: '#F472B6' },
        { cx: 250, cy: 600, t0: 18.2, color: '#34D399' },
        { cx: 820, cy: 560, t0: 20.0, color: '#FB923C' }
      ];
      for (const b of bursts) {
        const age = t - b.t0;
        if (age < 0 || age > 2.4) continue;
        const u = age / 2.4;
        ctx.save();
        ctx.globalAlpha = 1 - u;
        for (let k = 0; k < 18; k++) {
          const ang = (k / 18) * Math.PI * 2;
          const rad = u * 190;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.cx + Math.cos(ang) * rad, b.cy + Math.sin(ang) * rad + 90 * u * u, 6 * (1 - u * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(zoom, zoom);
    ctx.translate(-camX, -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Big Plaza Banner: "2026 ERROR!" -> snaps into blazing "HAPPY NEW YEAR 2027!" at 12.2s!
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(210, GROUND_Y - 560, 660, 175, 28);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.strokeStyle = t >= 12.2 ? '#FACC15' : '#EF4444';
    ctx.stroke();

    ctx.textAlign = 'center';
    if (t < 12.2) {
      ctx.fillStyle = '#EF4444';
      ctx.font = '900 48px Consolas, monospace';
      ctx.fillText('2026 — STUCK!', 540, GROUND_Y - 468);
      ctx.fillStyle = '#FCA5A5';
      ctx.font = 'bold 26px Inter, Arial, sans-serif';
      ctx.fillText('BUG BLOCKED NEW YEAR!', 540, GROUND_Y - 418);
    } else {
      ctx.fillStyle = '#34D399';
      ctx.font = 'bold 30px Inter, Arial, sans-serif';
      ctx.fillText('HAPPY NEW YEAR', 540, GROUND_Y - 498);
      ctx.fillStyle = '#FACC15';
      ctx.font = '900 72px Inter, Arial, sans-serif';
      ctx.fillText('2027! 🎉', 540, GROUND_Y - 424);
    }
    ctx.restore();

    // Bug sits smugly on pedestal at x=720 until Pixel crashes into him at 10.8s!
    if (t < 12.2) {
      const sq = t >= 10.7 ? clamp((t - 10.7) / 0.4, 0, 1) : 0;
      drawBug(ctx, {
        x: 720, y: GROUND_Y - 35, walkPhase: t * 14, jitter: t,
        squashed: sq, carryingText: sq < 0.3 ? '2026' : null
      });
    }

    // Cursor acts as spring launcher at x=300 (t=5.5..8.0s)
    if (t >= 4.5 && t < 12.0) {
      drawCursor(ctx, {
        x: 310, y: t > 7.2 && t < 7.6 ? GROUND_Y - 90 : GROUND_Y - 60,
        angle: -0.9, grabbing: false,
        clicking: t > 7.2 && t < 7.7 ? ramp(t, 7.2, 7.7) : 0
      });
    }

    // Pixel launched by Cursor (7.2..10.8s) -> lands beside Byte & Robo cheering "2027!"
    let px = 310;
    let py = GROUND_Y - 118;
    let spin = 0;
    if (t < 7.2) {
      px = lerp(180, 310, ramp(t, 0, 4.0));
    } else if (t < 10.8) {
      const u = ramp(t, 7.2, 10.8);
      px = lerp(310, 720, u);
      py = GROUND_Y - 118 - Math.sin(u * Math.PI) * 320;
      spin = u * Math.PI * 4;
    } else {
      px = lerp(720, 400, easeOutCubic(ramp(t, 10.8, 13.0)));
      const cheerJump = t >= 13.0 ? Math.abs(Math.sin(t * 7)) * 38 : 0;
      py = GROUND_Y - 118 - cheerJump;
    }

    drawGroundShadow(ctx, px, GROUND_Y, Math.max(0, GROUND_Y - 118 - py), 52);
    drawPixel(ctx, {
      x: px, y: py, groundY: GROUND_Y, facing: t >= 13.0 ? 0 : 1,
      spinAngle: spin,
      armLTarget: t >= 13.0 ? { x: px - 58, y: py - 95 } : null,
      armRTarget: t >= 13.0 ? { x: px + 58, y: py - 95 } : null,
      browType: t >= 12.2 ? 'smug' : 'determined',
      mouthType: 'grin'
    });

    // Byte & Robo join celebration cleanly!
    const byX = 240;
    const roX = 780;
    drawGroundShadow(ctx, byX, GROUND_Y, 0, 50);
    drawByte(ctx, {
      x: byX, y: GROUND_Y - 118 - (t >= 13.0 ? Math.abs(Math.cos(t * 7)) * 32 : 0),
      groundY: GROUND_Y, facing: t >= 13.0 ? 0 : 1,
      armLTarget: t >= 13.0 ? { x: byX - 54, y: GROUND_Y - 210 } : null,
      armRTarget: t >= 13.0 ? { x: byX + 54, y: GROUND_Y - 210 } : null,
      mouthType: 'grin'
    });

    drawGroundShadow(ctx, roX, GROUND_Y, 0, 60);
    drawRobo(ctx, {
      x: roX, groundY: GROUND_Y, facing: t >= 13.0 ? 0 : -1,
      eyeMode: t >= 12.2 ? 'happy' : 'normal',
      ledMode: t >= 12.2 ? 'granted' : 'idle',
      armReach: t >= 13.0 ? 0.8 : 0
    });

    pva006Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'BUG TRIED TO CANCEL 2027!', '#FACC15');
    drawNextTeaserCard(ctx, t, 21.8, 'NEXT: WI-FI VS MOBILE DATA', 'Whose turn is it to drop your connection?! 📶', '#38BDF8');
  }
};

// ============================================================================
// EPISODE PVA-007-V2 (2027-01-02): WI-FI VS MOBILE DATA!
// ============================================================================
const pva007Vfx = new DeterministicVFX();
pva007Vfx.addSparks(4.5, 420, GROUND_Y - 200, 12, '#38BDF8', 701);
pva007Vfx.addSparks(9.2, 720, GROUND_Y - 200, 12, '#34D399', 702);
pva007Vfx.addImpactStar(17.6, 560, GROUND_Y - 120, '#FACC15');
pva007Vfx.addDustBurst(17.6, 560, GROUND_Y, 20, 1, 703);

const pva007 = {
  id: 'PVA-007-V2',
  date: '2027-01-02',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-007-v2-wifi-vs-data',
  title: 'Wi-Fi vs 5G Data Playing Ping-Pong With Your Call! 📶',
  altTitles: [
    'Why Does Wi-Fi Drop Right When You Switch To Data?! 😂',
    'Wi-Fi & 5G Tossed Pixel Like A Ping-Pong Ball!',
    'And Then "Accept All Cookies" Dropped On Both!'
  ],
  fps: 60,
  durationSec: 24.0,
  thumbTime: 10.5,
  nextHook: 'ACCEPT COOKIES',
  desc: 'Pixel & Byte try streaming a huge video — only for living Wi-Fi and 5G Signal icons to play ping-pong tossing the glowing data packet back and forth until a giant ACCEPT ALL COOKIES banner flattens everyone!',
  hashtags: '#WifiVsData #StickmanAnimation #CreativeCoding #Shorts #PixelDevUI',
  keywords: 'wifi vs data comedy animation, stickman coding animation, accept cookies popup meme, html5 canvas',
  pinnedComment: 'Turn off Wi-Fi and 5G slows down; turn off 5G and Wi-Fi drops! 😂 Next episode: Dark Mode vs Accept Cookies!',
  igOpening: 'Wi-Fi and 5G whenever you load one important page... 📶😭',
  fbQuestion: 'Which drops at the worst time for you: Wi-Fi or Mobile Data?',
  audioEvents: [
    { kind: 'step', t: 0.2 }, { kind: 'pop', t: 3.5, f0: 420, f1: 780 },
    { kind: 'pop', t: 6.0, f0: 780, f1: 420 }, { kind: 'pop', t: 9.2, f0: 460, f1: 860 },
    { kind: 'glitch', t: 13.0 }, { kind: 'whoosh', t: 16.8 }, { kind: 'impact', t: 17.6 },
    { kind: 'bell', t: 21.8 }
  ],
  draw(ctx, t) {
    const camX = 560;
    const shake = t > 17.6 && t < 18.0 ? Math.sin(t * 90) * 20 : 0;
    drawDesktopSkyAndParallax(ctx, camX + shake, W, H, t, t > 17.6 ? 'denied' : 'neutral');

    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.translate(-(camX + shake), -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Living Wi-Fi Pillar (left x=330) & 5G Pillar (right x=810)
    const wifiBounce = Math.abs(Math.sin(t * 7)) * 18;
    const dataBounce = Math.abs(Math.cos(t * 7)) * 18;

    // Wi-Fi Character
    ctx.save();
    ctx.translate(330, GROUND_Y - 120 - wifiBounce);
    for (let k = 1; k <= 3; k++) {
      ctx.beginPath();
      ctx.arc(0, 35, k * 24, Math.PI * 1.2, Math.PI * 1.8);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 10;
      ctx.stroke();
    }
    ctx.fillStyle = '#E2E8F0';
    ctx.font = 'bold 24px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WI-FI', 0, 75);
    ctx.restore();

    // 5G Character
    ctx.save();
    ctx.translate(810, GROUND_Y - 120 - dataBounce);
    for (let b = 0; b < 4; b++) {
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.roundRect(-36 + b * 22, 36 - b * 16, 16, 20 + b * 16, 5);
      ctx.fill();
    }
    ctx.fillStyle = '#E2E8F0';
    ctx.font = 'bold 24px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('5G DATA', 10, 75);
    ctx.restore();

    // Glowing Data Packet Ping-Pong ball tossed back and forth between Wi-Fi (330) and 5G (810)!
    if (t < 17.6) {
      const ping = (Math.sin(t * 2.8) + 1) * 0.5;
      const pktX = lerp(360, 780, ping);
      const pktY = GROUND_Y - 170 - Math.sin(ping * Math.PI) * 190;
      ctx.beginPath();
      ctx.arc(pktX, pktY, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#FACC15';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#0D1326';
      ctx.stroke();
      ctx.fillStyle = '#0D1326';
      ctx.font = 'bold 14px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('MB', pktX, pktY + 5);
    }

    // Giant "ACCEPT ALL COOKIES" Anvil drops at 16.9..17.6s!
    if (t >= 16.8) {
      const cy = lerp(-800, GROUND_Y - 260, easeInCubic(ramp(t, 16.8, 17.6)));
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(280, cy, 560, 260, 24);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#F59E0B';
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 36px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ACCEPT ALL COOKIES?', 560, cy + 100);
      ctx.beginPath();
      ctx.roundRect(410, cy + 145, 300, 66, 16);
      ctx.fillStyle = '#10B981';
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = '900 28px Inter, Arial, sans-serif';
      ctx.fillText('ALLOW ALL [YES]', 560, cy + 188);
      ctx.restore();
    }

    // Pixel & Byte watching the ping-pong battle -> ducking/shocked when Cookies lands!
    const px = 470;
    const bx = 660;
    const look = Math.sin(t * 2.8);
    drawGroundShadow(ctx, px, GROUND_Y, 0, 50);
    drawPixel(ctx, {
      x: px, y: GROUND_Y - 118, groundY: GROUND_Y, facing: look > 0 ? 1 : -1,
      eyeLookX: look, browType: t > 17.5 ? 'shock' : 'curious', mouthType: t > 17.5 ? 'shock' : 'wavy'
    });
    drawGroundShadow(ctx, bx, GROUND_Y, 0, 50);
    drawByte(ctx, {
      x: bx, y: GROUND_Y - 118, groundY: GROUND_Y, facing: look > 0 ? 1 : -1,
      eyeLookX: look, browType: t > 17.5 ? 'shock' : 'dazed', mouthType: t > 17.5 ? 'gasp' : 'flat'
    });

    pva007Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'WI-FI OR DATA? PICK ONE!', '#38BDF8');
    drawNextTeaserCard(ctx, t, 20.8, 'NEXT: ACCEPT COOKIES!', 'Pixel bakes real cookies for the popup... 🍪', '#F59E0B');
  }
};

export const SERIES_A_EPISODES = [pva002, pva003, pva004, pva005, pva006, pva007];
