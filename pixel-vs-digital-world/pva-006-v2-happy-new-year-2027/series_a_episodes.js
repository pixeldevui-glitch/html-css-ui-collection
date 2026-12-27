/**
 * PixelDev UI V2.0 — Series A (RECREATED CINEMATIC UPGRADE): Dec 28 -> Jan 02
 * 6 multi-shot articulated stickman comedy films matching PVA-001-V2 choreography quality.
 * Features world-locked IK locomotion, obstacles, spring/catapult physics, dust/sparks, and all 5 characters.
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
  if (t > 2.5) return;
  const alpha = 1 - ramp(t, 2.0, 2.5);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 360, 156, 720, 74, 37);
  ctx.fillStyle = 'rgba(10, 16, 36, 0.92)';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = accent;
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  let fs = 32;
  ctx.font = `900 ${fs}px Inter, Arial, sans-serif`;
  while (fs > 22 && ctx.measureText(text).width > 670) {
    fs -= 1;
    ctx.font = `900 ${fs}px Inter, Arial, sans-serif`;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2, 194);
  ctx.restore();
}

function drawNextTeaserCard(ctx, t, startT, titleText, subText, accent = '#F59E0B') {
  if (t < startT) return;
  const u = clamp((t - startT) / 0.55, 0, 1);
  const dropY = lerp(-400, 140, easeOutBounce(u));
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 24;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 340, dropY, 680, 210, 26);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 5;
  ctx.strokeStyle = accent;
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.font = 'bold 22px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('COMING NEXT — 08:00 AM', W / 2, dropY + 46);

  ctx.fillStyle = '#FFFFFF';
  let ts = 40;
  ctx.font = `900 ${ts}px Inter, Arial, sans-serif`;
  while (ts > 24 && ctx.measureText(titleText).width > 620) {
    ts -= 2;
    ctx.font = `900 ${ts}px Inter, Arial, sans-serif`;
  }
  ctx.fillText(titleText, W / 2, dropY + 108);

  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 24px Inter, Arial, sans-serif';
  ctx.fillText(subText, W / 2, dropY + 164);
  ctx.restore();
}

function drawFloorKeyPad(ctx, startX, groundY, activeIdx, t) {
  const keys = ['P', 'A', 'S', '★', '9', 'OK'];
  ctx.save();
  for (let i = 0; i < keys.length; i++) {
    const kx = startX + i * 86;
    const pressed = activeIdx === i;
    const ky = groundY - (pressed ? 10 : 22);
    ctx.beginPath();
    ctx.roundRect(kx, ky, 74, pressed ? 14 : 26, 8);
    ctx.fillStyle = pressed ? '#38BDF8' : (i === 5 ? '#10B981' : '#334155');
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#0D1326';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 18px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(keys[i], kx + 37, ky + (pressed ? 12 : 18));
  }
  ctx.restore();
}

// ============================================================================
// PVA-002-V2 (2026-12-28): WRONG PASSWORD! (6-Shot Physical Key-Stomp Comedy)
// ============================================================================
const pva002Vfx = new DeterministicVFX();
pva002Vfx.addDustBurst(1.4, 340, GROUND_Y, 10, -1, 2001);
pva002Vfx.addImpactStar(4.4, 420, GROUND_Y - 120, '#EF4444');
pva002Vfx.addSparks(4.4, 420, GROUND_Y - 40, 16, '#EF4444', 2002);
pva002Vfx.addSparks(13.8, 760, GROUND_Y - 220, 20, '#FACC15', 2003);
pva002Vfx.addImpactStar(15.2, 620, GROUND_Y - 140, '#EF4444');
pva002Vfx.addSparks(19.0, 540, GROUND_Y - 400, 14, '#EF4444', 2004);

const pva002 = {
  id: 'PVA-002-V2',
  date: '2026-12-28',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-002-v2-wrong-password',
  title: 'Even His NEW Password Was Rejected?! 😤',
  altTitles: [
    'He Stomped A Giant Keyboard... And Got Locked Out For 9999s! 😂',
    '"New Password Cannot Be Old Password" Rage!',
    'Pixel vs The Impossible Password Reset Vault!'
  ],
  fps: 60,
  durationSec: 25.0,
  thumbTime: 14.2,
  nextHook: 'LAST 1% SURVIVAL',
  desc: 'Pixel sprints up to a giant password gate and literally jumps across giant floor keys to type his password — only for a steel "WRONG PASSWORD" anvil to squash him, followed by "cannot be same as old password" and a blinking 1% battery alarm!',
  hashtags: '#StickmanAnimation #TechHumor #CreativeCoding #Shorts #PixelDevUI',
  keywords: 'wrong password animation comedy, pixel vs digital world, stickman keyboard jump, html5 canvas',
  pinnedComment: 'Every single password rule error in 25 seconds 😂 Next morning: 1% Battery Survival!',
  igOpening: 'He literally stomped giant keys just to get THIS error... 🤦‍♂️😂',
  fbQuestion: 'What is the most annoying password rule you have hit online?',
  audioEvents: [
    { kind: 'step', t: 0.1 }, { kind: 'step', t: 0.34 }, { kind: 'step', t: 0.58 }, { kind: 'skid', t: 1.2 },
    { kind: 'pop', t: 2.3, f0: 440, f1: 720 }, { kind: 'pop', t: 2.9, f0: 500, f1: 820 }, { kind: 'click', t: 3.6 },
    { kind: 'impact', t: 4.4 }, { kind: 'whoosh', t: 6.2 },
    { kind: 'click', t: 8.2 }, { kind: 'click', t: 9.0 }, { kind: 'click', t: 9.8 }, { kind: 'click', t: 10.6 },
    { kind: 'error', t: 13.8 }, { kind: 'impact', t: 15.2 }, { kind: 'glitch', t: 18.8 }, { kind: 'bell', t: 22.8 }
  ],
  draw(ctx, t) {
    const alarmRed = (t > 4.4 && t < 6.0) || (t > 13.8 && t < 17.5) || t > 19.0;
    const camX = t < 2.0 ? lerp(180, 480, ramp(t, 0, 1.5)) :
                 t < 7.0 ? 520 :
                 t < 15.5 ? lerp(520, 610, ramp(t, 7.0, 13.8)) :
                 lerp(610, 540, easeInOut(ramp(t, 16.5, 19.5)));
    const zoom = t < 6.8 ? 1.0 : t < 13.5 ? 1.08 : t < 18.0 ? 0.96 : lerp(0.96, 1.24, ramp(t, 19.5, 22.0));
    const shake = ((t > 4.4 && t < 4.8) || (t > 15.2 && t < 15.65)) ? Math.sin(t * 95) * 22 : 0;

    drawDesktopSkyAndParallax(ctx, camX + shake, W, H, t, alarmRed ? 'denied' : 'neutral');

    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(zoom, zoom);
    ctx.translate(-(camX + shake), -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Giant AUTH_RESET.EXE Vault Gate at x = 860
    const vx = 860, vy = GROUND_Y - 580;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(vx - 190, vy, 380, 580, 26);
    ctx.fillStyle = '#0F172A'; ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = alarmRed ? '#EF4444' : '#F59E0B'; ctx.stroke();

    ctx.fillStyle = '#FBBF24'; ctx.font = 'bold 24px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText('AUTH_VAULT.EXE', vx, vy + 54);

    ctx.beginPath(); ctx.roundRect(vx - 155, vy + 94, 310, 260, 18);
    ctx.fillStyle = '#1E293B'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = alarmRed ? '#EF4444' : '#38BDF8'; ctx.stroke();

    if (t < 4.4) {
      const dots = t < 2.2 ? 0 : Math.min(4, Math.floor((t - 2.2) * 1.8));
      ctx.fillStyle = '#E2E8F0'; ctx.font = 'bold 28px Inter, Arial, sans-serif';
      ctx.fillText('ENTER PASSWORD', vx, vy + 162);
      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 34px Consolas, monospace';
      ctx.fillText('•'.repeat(dots) || '____', vx, vy + 235);
    } else if (t < 7.2) {
      ctx.fillStyle = '#EF4444'; ctx.font = '900 32px Inter, Arial, sans-serif';
      ctx.fillText('WRONG', vx, vy + 185);
      ctx.fillText('PASSWORD!', vx, vy + 230);
    } else if (t < 13.8) {
      const dots = Math.min(6, Math.floor(Math.max(0, t - 7.8) * 1.1));
      ctx.fillStyle = '#66FFE1'; ctx.font = 'bold 24px Inter, Arial, sans-serif';
      ctx.fillText('SET NEW PASSWORD', vx, vy + 158);
      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 32px Consolas, monospace';
      ctx.fillText('★#9@K!'.slice(0, dots) || '______', vx, vy + 230);
    } else {
      ctx.fillStyle = '#FCA5A5'; ctx.font = '900 23px Inter, Arial, sans-serif';
      ctx.fillText('CANNOT BE SAME', vx, vy + 162);
      ctx.fillText('AS OLD PASSWORD!', vx, vy + 200);
      ctx.fillStyle = '#EF4444'; ctx.font = 'bold 24px Consolas, monospace';
      ctx.fillText(t > 15.2 ? 'LOCKED: 9999s' : 'DENIED [X]', vx, vy + 275);
    }
    ctx.restore();

    // Physical Stompable Floor Keyboard Pad (x = 180..680)
    let activeKey = -1;
    if (t >= 2.2 && t < 3.8) activeKey = Math.floor((t - 2.2) / 0.55);
    else if (t >= 8.0 && t < 12.2) activeKey = Math.floor((t - 8.0) / 0.72);
    else if (t >= 13.6 && t < 13.95) activeKey = 5;
    drawFloorKeyPad(ctx, 180, GROUND_Y, activeKey, t);

    // Falling Steel "WRONG PASSWORD" Anvil squashing Pixel (4.1..5.6s)
    if (t >= 4.05 && t < 6.4) {
      const ay = t < 4.4 ? lerp(-500, GROUND_Y - 125, easeInCubic(ramp(t, 4.05, 4.4))) :
                 t < 5.6 ? GROUND_Y - 125 : lerp(GROUND_Y - 125, -500, easeInCubic(ramp(t, 5.6, 6.4)));
      ctx.save();
      ctx.beginPath(); ctx.roundRect(300, ay, 240, 120, 16);
      ctx.fillStyle = '#991B1B'; ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = '#EF4444'; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '900 28px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('WRONG!', 420, ay + 70);
      ctx.restore();
    }

    // Cursor drags Battery Drain meter overhead (17.5..22.0s)
    if (t >= 17.4) {
      const batU = ramp(t, 17.4, 19.2);
      const bx = 460;
      const by = lerp(-240, GROUND_Y - 430, easeOutBounce(batU));
      const pct = t < 18.8 ? Math.round(lerp(45, 1, ramp(t, 17.8, 18.8))) : 1;
      const blinkOn = Math.sin(t * 16) > -0.25;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(bx - 125, by, 250, 82, 18);
      ctx.fillStyle = '#0F172A'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = (pct === 1 && blinkOn) ? '#EF4444' : '#F59E0B'; ctx.stroke();
      ctx.fillStyle = pct === 1 ? '#EF4444' : '#FACC15';
      ctx.fillRect(bx - 105, by + 18, Math.max(12, pct * 1.4), 46);
      ctx.fillStyle = '#FFFFFF'; ctx.font = '900 30px Consolas, monospace'; ctx.textAlign = 'center';
      ctx.fillText(`${pct}% BAT`, bx + 35, by + 51);
      ctx.restore();
      if (t < 19.6) {
        drawCursor(ctx, { x: bx + 95, y: by - 10, grabbing: t < 19.0 });
      }
    }

    // Pixel full physical choreography
    let px = 420, py = GROUND_Y - 118, pFacing = 1, pScaleX = 1, pScaleY = 1;
    let brow = 'determined', mouth = 'grin', eyeScale = 1, spin = 0;
    let footL = null, footR = null, armL = null, armR = null;

    if (t < 1.55) {
      px = lerp(-20, 340, easeOutCubic(ramp(t, 0, 1.5)));
      const g = computeWorldLockedGait(px, GROUND_Y, 92, 48, 1);
      footL = g.leftFoot; footR = g.rightFoot; py = GROUND_Y - 118 + g.bobY;
    } else if (t < 4.0) {
      // Hops playfully key-to-key stomping password!
      const hopPhase = ((t - 1.6) * 1.6) % 1;
      px = lerp(220, 560, ramp(t, 1.6, 4.0));
      const arc = Math.sin(hopPhase * Math.PI) * 95;
      py = GROUND_Y - 135 - arc;
      footL = { x: px - 20, y: py + 115 };
      footR = { x: px + 20, y: py + 115 };
      brow = 'smug'; mouth = 'grin';
    } else if (t < 6.0) {
      // Squashed flat under WRONG anvil -> pops back dazed!
      px = 420;
      const flat = t < 5.6 ? 1 : 1 - ramp(t, 5.6, 6.0);
      pScaleX = 1 + flat * 0.45;
      pScaleY = 1 - flat * 0.45;
      py = GROUND_Y - 118 * pScaleY;
      footL = { x: px - 36, y: GROUND_Y }; footR = { x: px + 36, y: GROUND_Y };
      brow = 'dazed'; mouth = 'wavy';
    } else if (t < 13.8) {
      // Energetic sprint-hops typing long complex new password across keypad!
      const u = ramp(t, 6.0, 13.6);
      px = lerp(220, 650, u);
      const hop = Math.abs(Math.sin(t * 9.5)) * 88;
      py = GROUND_Y - 135 - hop;
      footL = { x: px - 22, y: py + 115 };
      footR = { x: px + 22, y: py + 115 };
      brow = 'determined'; mouth = 'grin';
    } else if (t < 16.5) {
      // Shocked -> rage jump slam against vault door!
      const u = ramp(t, 13.8, 15.2);
      px = t < 15.2 ? lerp(650, 635, u) : lerp(635, 510, easeOutCubic(ramp(t, 15.2, 16.5)));
      py = GROUND_Y - 118 - (t < 15.5 ? Math.sin(ramp(t, 14.5, 15.5) * Math.PI) * 70 : 0);
      brow = 'shock'; mouth = 'shock'; eyeScale = 1.35;
      armR = { x: px + 65, y: py - 40 };
    } else {
      // Notices 1% Battery, slow comedic front camera turn!
      px = 510;
      py = GROUND_Y - 118;
      pFacing = 1 - easeInOut(ramp(t, 19.6, 20.6));
      brow = 'shock'; mouth = 'shock'; eyeScale = 1.45;
      footL = { x: px - 26, y: GROUND_Y }; footR = { x: px + 26, y: GROUND_Y };
      armL = { x: px - 46, y: py + 8 }; armR = { x: px + 46, y: py + 8 };
    }

    drawGroundShadow(ctx, px, GROUND_Y, Math.max(0, GROUND_Y - 118 - py), 54);
    drawPixel(ctx, {
      x: px, y: py, groundY: GROUND_Y, facing: pFacing, scaleX: pScaleX, scaleY: pScaleY,
      footLTarget: footL, footRTarget: footR, armLTarget: armL, armRTarget: armR,
      browType: brow, mouthType: mouth, eyeScale, spinAngle: spin,
      eyeLookY: t > 17.5 && t < 20.0 ? -0.7 : 0
    });

    pva002Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'HE BUILT A GIANT KEYBOARD TO LOG IN!', '#F59E0B');
    drawNextTeaserCard(ctx, t, 22.0, 'NEXT: LAST 1% SURVIVAL', 'Every app light is turning off right now!', '#EF4444');
  }
};

// ============================================================================
// PVA-003-V2 (2026-12-29): LAST 1% SURVIVAL! (6-Shot Obstacle Course + Ad Rocket)
// ============================================================================
const pva003Vfx = new DeterministicVFX();
pva003Vfx.addDustBurst(3.2, 340, GROUND_Y, 10, -1, 3001);
pva003Vfx.addSparks(5.8, 560, GROUND_Y - 10, 12, '#FB923C', 3002);
pva003Vfx.addImpactStar(8.6, 800, GROUND_Y - 190, '#EC4899');
pva003Vfx.addSparks(17.2, 920, GROUND_Y - 260, 22, '#FACC15', 3003);
pva003Vfx.addSparks(19.6, 980, GROUND_Y - 160, 28, '#34D399', 3004);

const pva003 = {
  id: 'PVA-003-V2',
  date: '2026-12-29',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-003-v2-last-one-percent',
  title: 'Sprinting At 1% Battery Through Pop-Up Traps! ⚡',
  altTitles: [
    'He Vaulted Pop-Up Ads At 1% Battery... Then Hit Glass! 😂',
    'How Did He Grapple Onto A Flying Skip Ad Rocket?!',
    'Last 1% Survival In The Digital City!'
  ],
  fps: 60,
  durationSec: 25.0,
  thumbTime: 8.6,
  nextHook: 'SKIP AD CHAOS',
  desc: 'With his world flashing 1% red alert, Pixel sprints with a giant golden charger cord — leaping over a giant RAM-Booster ad, sliding under a warning banner, smashing nose-first into a pop-up wall, and grappling onto a flying Skip Ad rocket!',
  hashtags: '#StickmanAnimation #BatteryLow #CreativeCoding #Shorts #PixelDevUI',
  keywords: '1 percent battery obstacle course, popup ad wall stickman, pixel vs digital world, html5 canvas',
  pinnedComment: 'Faceplanting into the Video Ad glass at 8.6s hurt just to animate 😂 Part 4: Skip Ad Chaos tomorrow!',
  igOpening: 'Vaulting popup ads at 1% battery... wait for the glass splat at 8s! ⚡😂',
  fbQuestion: 'Have you ever tripped over something running for your phone charger?',
  audioEvents: [
    { kind: 'step', t: 0.1 }, { kind: 'step', t: 0.35 }, { kind: 'whoosh', t: 2.8 },
    { kind: 'step', t: 4.1 }, { kind: 'whoosh', t: 5.2 }, { kind: 'skid', t: 5.6 },
    { kind: 'whoosh', t: 7.4 }, { kind: 'impact', t: 8.6 },
    { kind: 'spring', t: 13.5 }, { kind: 'click', t: 17.2 }, { kind: 'chime', t: 19.6 }, { kind: 'bell', t: 22.8 }
  ],
  draw(ctx, t) {
    const isCharged = t >= 19.6;
    const mood = isCharged ? 'granted' : (Math.sin(t * 8) > 0 ? 'denied' : 'neutral');
    const camX = t < 12.0 ? clamp(lerp(180, 740, ramp(t, 0, 9.0)), 180, 780) : 780;
    const zoom = t < 9.0 ? 0.98 : t < 14.0 ? 1.08 : 1.0;
    const shake = ((t > 8.6 && t < 8.95) || (t > 17.2 && t < 17.5)) ? Math.sin(t * 95) * 18 : 0;

    drawDesktopSkyAndParallax(ctx, camX + shake, W, H, t, mood);
    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(zoom, zoom);
    ctx.translate(-(camX + shake), -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Obstacle 1: Giant "FREE RAM" Ad crate at x=330 (Pixel jumps over!)
    ctx.save();
    ctx.beginPath(); ctx.roundRect(280, GROUND_Y - 125, 130, 125, 16);
    ctx.fillStyle = '#F59E0B'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#0D1326'; ctx.stroke();
    ctx.fillStyle = '#0D1326'; ctx.font = '900 22px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('AD #1', 345, GROUND_Y - 56);
    ctx.restore();

    // Obstacle 2: Elevated "ALERT.EXE" Banner at x=560 (clearance 145px -> Pixel slides under!)
    ctx.save();
    ctx.beginPath(); ctx.roundRect(490, GROUND_Y - 310, 180, 160, 18);
    ctx.fillStyle = '#1E293B'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#EC4899'; ctx.stroke();
    ctx.fillStyle = '#F472B6'; ctx.font = '900 24px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText('ALERT AD', 580, GROUND_Y - 220);
    ctx.restore();

    // Glowing Wall Charger Outlet Pillar at x = 990
    ctx.save();
    ctx.beginPath(); ctx.roundRect(940, GROUND_Y - 340, 130, 340, 18);
    ctx.fillStyle = '#1E293B'; ctx.fill(); ctx.lineWidth = 6;
    ctx.strokeStyle = isCharged ? '#10B981' : '#38BDF8'; ctx.stroke();
    ctx.fillStyle = isCharged ? '#34D399' : '#FACC15';
    ctx.fillRect(975, GROUND_Y - 210, 14, 42);
    ctx.fillRect(1010, GROUND_Y - 210, 14, 42);
    ctx.restore();

    // Pop-up Video Ad Steel Door dragged by Cursor over socket (7.2..17.4s)
    if (t >= 6.8 && t < 17.6) {
      const drop = t < 7.4 ? lerp(-600, 0, easeInCubic(ramp(t, 6.8, 7.4))) : 0;
      const adX = 875;
      const adY = GROUND_Y - 360 + drop;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(adX - 110, adY, 220, 360, 20);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.94)'; ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = '#EC4899'; ctx.stroke();
      ctx.fillStyle = '#FDE047'; ctx.font = '900 28px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('VIDEO AD', adX, adY + 120);
      ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 22px Consolas, monospace';
      ctx.fillText('0:30 LEFT', adX, adY + 165);
      // Floating SKIP AD rocket target at top corner of popup!
      const rx = adX + 75, ry = adY - 38 - Math.sin(t * 6) * 14;
      ctx.beginPath(); ctx.roundRect(rx - 68, ry - 26, 136, 52, 14);
      ctx.fillStyle = '#38BDF8'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#0D1326'; ctx.stroke();
      ctx.fillStyle = '#0D1326'; ctx.font = '900 22px Inter, Arial, sans-serif';
      ctx.fillText('SKIP >>', rx, ry + 8);
      ctx.restore();
    }

    // Pixel full athletic parkour + glass splat + cable grapple launch!
    let px = 80, py = GROUND_Y - 118, tilt = 0.25, brow = 'determined', mouth = 'pant';
    let footL = null, footR = null, armL = null, armR = null, scaleX = 1, scaleY = 1;

    if (t < 2.6) {
      px = lerp(60, 240, ramp(t, 0, 2.6));
      const g = computeWorldLockedGait(px, GROUND_Y, 90, 48, 1);
      footL = g.leftFoot; footR = g.rightFoot; py = GROUND_Y - 118 + g.bobY;
    } else if (t < 4.0) {
      // Leap over AD #1!
      const u = ramp(t, 2.6, 4.0);
      px = lerp(240, 450, u);
      py = GROUND_Y - 118 - Math.sin(u * Math.PI) * 190;
      footL = { x: px - 28, y: py + 92 }; footR = { x: px + 28, y: py + 82 };
    } else if (t < 5.2) {
      px = lerp(450, 485, ramp(t, 4.0, 5.2));
      const g = computeWorldLockedGait(px, GROUND_Y, 85, 42, 1);
      footL = g.leftFoot; footR = g.rightFoot; py = GROUND_Y - 118 + g.bobY;
    } else if (t < 6.7) {
      // Low Baseball Slide right under ALERT AD!
      const u = ramp(t, 5.2, 6.7);
      px = lerp(485, 705, easeOutCubic(u));
      py = GROUND_Y - 38; tilt = -1.2;
      footL = { x: px + 88, y: GROUND_Y - 8 }; footR = { x: px + 72, y: GROUND_Y - 24 };
      armL = { x: px - 50, y: GROUND_Y - 18 };
    } else if (t < 8.6) {
      // Dive toward outlet -> SMASH nose-first into Video Ad Glass at 8.6s!
      const u = ramp(t, 6.7, 8.6);
      px = lerp(705, 755, u);
      py = GROUND_Y - 125 - Math.sin(u * Math.PI * 0.7) * 85;
      tilt = 0.55; mouth = 'gasp';
    } else if (t < 11.5) {
      // Squashed flat sliding down glass!
      px = 755;
      py = lerp(GROUND_Y - 190, GROUND_Y - 118, ramp(t, 8.6, 11.2));
      scaleX = 0.78; scaleY = 1.15; tilt = 0.05; brow = 'dazed'; mouth = 'wavy';
      footL = { x: px - 22, y: GROUND_Y }; footR = { x: px + 22, y: GROUND_Y };
    } else if (t < 17.2) {
      // Elastic cable slingshot launch straight up to SKIP >> rocket (950, GROUND_Y - 398)!
      const u = ramp(t, 13.5, 17.2);
      px = t < 13.5 ? 720 : lerp(720, 920, u);
      py = t < 13.5 ? GROUND_Y - 94 : lerp(GROUND_Y - 94, GROUND_Y - 360, Math.sin(u * Math.PI * 0.7));
      tilt = t < 13.5 ? -0.4 : 0.45;
      brow = 'determined'; mouth = 'grin';
      armR = { x: px + 60, y: py - 45 };
    } else {
      // Lands by socket & plugs cord cleanly home!
      px = lerp(920, 885, easeOutCubic(ramp(t, 17.2, 19.6)));
      py = t < 19.4 ? lerp(GROUND_Y - 320, GROUND_Y - 118, easeInCubic(ramp(t, 17.2, 19.4))) : GROUND_Y - 118;
      footL = { x: px - 24, y: GROUND_Y }; footR = { x: px + 24, y: GROUND_Y };
      brow = isCharged ? 'smug' : 'shock'; mouth = 'grin';
      armR = { x: isCharged ? 970 : px + 46, y: isCharged ? GROUND_Y - 190 : py - 30 };
    }

    // Golden charging cable attached to hand!
    const plugX = isCharged ? 978 : px + 48;
    const plugY = isCharged ? GROUND_Y - 190 : py - 24;
    ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(px - 45, GROUND_Y - 8); ctx.quadraticCurveTo(px, GROUND_Y - 36, plugX, plugY); ctx.stroke();

    drawGroundShadow(ctx, px, GROUND_Y, Math.max(0, GROUND_Y - 118 - py), 52);
    drawPixel(ctx, {
      x: px, y: py, groundY: GROUND_Y, facing: 1, torsoTilt: tilt, scaleX, scaleY,
      footLTarget: footL, footRTarget: footR, armLTarget: armL, armRTarget: armR,
      browType: brow, mouthType: mouth, sweatDrops: isCharged ? 0 : 2
    });

    pva003Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'SURVIVE POP-UP ADS AT 1% BATTERY!', '#EF4444');
    drawNextTeaserCard(ctx, t, 21.8, 'NEXT: SKIP AD CHAOS!', 'A rogue Skip Ad button outsmarts BOTH Pixel & Byte!', '#EC4899');
  }
};

// ============================================================================
// PVA-004-V2 (2026-12-30): SKIP AD CHAOS! (Byte + Cursor Lasso Team-Up + 2027 Hype)
// ============================================================================
const pva004Vfx = new DeterministicVFX();
pva004Vfx.addSparks(4.5, 520, GROUND_Y - 260, 14, '#38BDF8', 4001);
pva004Vfx.addImpactStar(15.2, 610, GROUND_Y - 220, '#FACC15');
pva004Vfx.addImpactStar(19.6, 590, GROUND_Y - 120, '#38BDF8');
pva004Vfx.addDustBurst(19.6, 590, GROUND_Y, 20, 1, 4002);

const pva004 = {
  id: 'PVA-004-V2',
  date: '2026-12-30',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-004-v2-skip-ad-chaos',
  title: 'Byte Catapults Pixel To Catch One Tiny Skip Ad! 😂',
  altTitles: [
    'When You Need Byte & Cursor Just To Click Skip Ad!',
    'We Trapped Skip Ad... And Dropped 2027 Update On Ourselves!',
    '2027 Is Coming — Click Skip Ad First!'
  ],
  fps: 60,
  durationSec: 25.0,
  thumbTime: 12.6,
  nextHook: '99% AT MIDNIGHT',
  desc: 'A winged [SKIP AD] button zooms around Desktop City beside a "LOADING 2027..." billboard. Byte launches Pixel off a springboard while Cursor traps it in a selection lasso — triggering a huge 2027 System Update drop!',
  hashtags: '#StickmanAnimation #SkipAd #CreativeCoding #Shorts #PixelDevUI',
  keywords: 'skip ad stickman catapult, pixel byte cursor comedy, 2027 advance update, html5 canvas',
  pinnedComment: 'Cursor using the selection box to cage Skip Ad was genius 😂 Tomorrow is NYE: 99% Right Before Midnight!',
  igOpening: 'Byte + Cursor + Pixel teamed up just to hit ONE Skip Ad... 😂🖱️',
  fbQuestion: 'Do you wait out ads or try clicking the tiny X?',
  audioEvents: [
    { kind: 'step', t: 0.1 }, { kind: 'step', t: 0.36 }, { kind: 'pop', t: 2.5, f0: 520, f1: 960 },
    { kind: 'spring', t: 4.5 }, { kind: 'whoosh', t: 8.5 }, { kind: 'click', t: 12.2 },
    { kind: 'impact', t: 15.2 }, { kind: 'whoosh', t: 18.8 }, { kind: 'impact', t: 19.6 }, { kind: 'bell', t: 22.8 }
  ],
  draw(ctx, t) {
    const camX = t < 16.0 ? lerp(320, 610, ramp(t, 0, 10.0)) : 600;
    const zoom = t < 17.5 ? 1.0 : 0.94;
    const shake = ((t > 15.2 && t < 15.5) || (t > 19.6 && t < 20.0)) ? Math.sin(t * 95) * 22 : 0;

    drawDesktopSkyAndParallax(ctx, camX + shake, W, H, t, 'neutral');
    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(zoom, zoom);
    ctx.translate(-(camX + shake), -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Pre-New-Year Horizon Tower Billboard ("2027 LOADING SOON") — left sky clear of Skip Ad!
    ctx.save();
    ctx.beginPath(); ctx.roundRect(120, GROUND_Y - 540, 290, 195, 20);
    ctx.fillStyle = '#0F172A'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
    ctx.fillStyle = '#66FFE1'; ctx.font = 'bold 22px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText('SYSTEM CALENDAR', 265, GROUND_Y - 492);
    ctx.fillStyle = '#FACC15'; ctx.font = '900 34px Inter, Arial, sans-serif';
    ctx.fillText('2027 SOON!', 265, GROUND_Y - 435);
    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 20px Inter, Arial, sans-serif';
    ctx.fillText('NEXT: BIG UPDATE', 265, GROUND_Y - 385);
    ctx.restore();

    // Springboard Pad at x=360 used by Pixel (4.4..7.2s)
    ctx.save();
    ctx.beginPath(); ctx.roundRect(305, GROUND_Y - 24, 110, 24, 8);
    ctx.fillStyle = '#38BDF8'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#0D1326'; ctx.stroke();
    ctx.restore();

    // Winged [SKIP AD] button zooming until Cursor cages it in a dashed selection marquee!
    if (t < 15.6) {
      let bx = 610, by = GROUND_Y - 290;
      if (t < 12.2) {
        bx = 590 + Math.sin(t * 3.8) * 195;
        by = GROUND_Y - 280 - Math.abs(Math.cos(t * 4.5)) * 165;
      } else {
        bx = 610; by = GROUND_Y - 230;
      }
      // Dashed Cursor Selection Box cage (10.5..15.6s)
      if (t >= 10.5) {
        const cageS = lerp(380, 210, easeOutCubic(ramp(t, 10.5, 12.2)));
        ctx.save();
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 4; ctx.setLineDash([12, 8]);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.fillRect(bx - cageS / 2, by - cageS / 3, cageS, cageS * 0.66);
        ctx.strokeRect(bx - cageS / 2, by - cageS / 3, cageS, cageS * 0.66);
        ctx.setLineDash([]);
        ctx.restore();
      }
      ctx.save();
      ctx.beginPath(); ctx.roundRect(bx - 88, by - 32, 176, 64, 16);
      ctx.fillStyle = t >= 15.0 ? '#10B981' : '#EC4899'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = '#0D1326'; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '900 26px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('SKIP AD >>', bx, by + 9);
      ctx.restore();

      if (t >= 9.5) {
        drawCursor(ctx, { x: bx + 80, y: by - 45, grabbing: t >= 12.2, clicking: t > 12.2 && t < 12.7 ? ramp(t, 12.2, 12.7) : 0 });
      }
    }

    // Giant "SYSTEM UPDATE 2027" Crashing Crate (18.8..25.0s) — generous spacing!
    if (t >= 18.8) {
      const uy = lerp(-800, GROUND_Y - 330, easeInCubic(ramp(t, 18.8, 19.6)));
      ctx.save();
      ctx.beginPath(); ctx.roundRect(380, uy, 440, 330, 26);
      ctx.fillStyle = '#1E293B'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '900 28px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('SYSTEM UPDATE 2027', 600, uy + 108);
      ctx.fillStyle = '#0F172A'; ctx.fillRect(435, uy + 160, 330, 44);
      ctx.fillStyle = '#38BDF8'; ctx.fillRect(440, uy + 165, 36, 34);
      ctx.fillStyle = '#66FFE1'; ctx.font = 'bold 24px Consolas, monospace';
      ctx.fillText('INSTALLING... 1%', 600, uy + 252);
      ctx.restore();
    }

    // Pixel diving/leaping vs Byte launching!
    let px = 210, py = GROUND_Y - 118, pTilt = 0.2;
    let bx = 760, by = GROUND_Y - 118;
    if (t < 4.4) {
      px = lerp(140, 360, ramp(t, 0, 4.4));
    } else if (t < 7.8) {
      const u = ramp(t, 4.4, 7.8);
      px = lerp(360, 540, u);
      py = GROUND_Y - 118 - Math.sin(u * Math.PI) * 280;
      pTilt = 0.4;
    } else if (t < 15.5) {
      // Double dropkick at trapped Skip Ad (13.8..15.5s)!
      const kick = ramp(t, 13.8, 15.2);
      px = lerp(470, 535, kick);
      py = GROUND_Y - 118 - Math.sin(kick * Math.PI) * 145;
      bx = lerp(760, 685, kick);
      by = GROUND_Y - 118 - Math.sin(kick * Math.PI) * 145;
    } else {
      px = lerp(520, 265, easeOutCubic(ramp(t, 19.2, 20.2)));
      bx = lerp(695, 920, easeOutCubic(ramp(t, 19.2, 20.2)));
    }

    drawGroundShadow(ctx, px, GROUND_Y, Math.max(0, GROUND_Y - 118 - py), 50);
    drawPixel(ctx, {
      x: px, y: py, groundY: GROUND_Y, facing: 1, torsoTilt: pTilt,
      browType: t > 19.5 ? 'shock' : 'determined', mouthType: t > 19.5 ? 'shock' : 'grin'
    });
    drawGroundShadow(ctx, bx, GROUND_Y, Math.max(0, GROUND_Y - 118 - by), 50);
    drawByte(ctx, {
      x: bx, y: by, groundY: GROUND_Y, facing: -1,
      browType: t > 19.5 ? 'shock' : 'smug', mouthType: t > 19.5 ? 'gasp' : 'grin'
    });

    pva004Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'TRAPPING A FLYING SKIP AD BUTTON!', '#EC4899');
    drawNextTeaserCard(ctx, t, 21.8, 'NEXT: 99% AT MIDNIGHT!', 'New Year Eve countdown stuck at 99%!', '#38BDF8');
  }
};

// ============================================================================
// PVA-005-V2 (2026-12-31): 99% AT 11:59 PM (NYE Advance Hype + Bug Debut!)
// ============================================================================
const pva005Vfx = new DeterministicVFX();
pva005Vfx.addSparks(6.8, 300, GROUND_Y - 220, 14, '#38BDF8', 5001);
pva005Vfx.addSparks(14.5, 790, GROUND_Y - 220, 22, '#A855F7', 5002);
pva005Vfx.addImpactStar(14.6, 800, GROUND_Y - 240, '#F472B6');

const pva005 = {
  id: 'PVA-005-V2',
  date: '2026-12-31',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-005-v2-infinite-update',
  title: 'Bug Stole The Last 1% At 11:59 PM!! 😭',
  altTitles: [
    '99% Update Bar vs Pixel, Byte & Robo Right Before 2027!',
    'New Year Eve Crisis: Who Stole The Final 1% Block?! 👾',
    'Stuck At 99% While The Midnight Clock Ticks Down!'
  ],
  fps: 60,
  durationSec: 25.0,
  thumbTime: 14.9,
  nextHook: 'HAPPY NEW YEAR 2027!',
  desc: 'With midnight seconds away, Pixel, Byte, and Robo push a giant 99% System Update bar with full force — until sneaky purple BUG pops out of the progress track, yanks the golden 1% core, and bolts into the night!',
  hashtags: '#NewYearEve #StickmanAnimation #CreativeCoding #Shorts #PixelDevUI',
  keywords: 'new year eve 99 percent meme, bug steals 1 percent, stickman vs bug, html5 canvas',
  pinnedComment: 'Bug really ruined New Year Eve at 23:59:56! 😂 Can Pixel, Byte & Robo catch him tomorrow morning for 2027 Finale?!',
  igOpening: 'Seconds left before Midnight... and Bug stole the 1% block?! ⏳👾',
  fbQuestion: 'Have you ever had an update freeze at 99% right when you needed your PC?',
  audioEvents: [
    { kind: 'step', t: 0.2 }, { kind: 'step', t: 0.5 }, { kind: 'whoosh', t: 2.5 },
    { kind: 'click', t: 5.5 }, { kind: 'servo', t: 7.0 }, { kind: 'glitch', t: 10.5 },
    { kind: 'spring', t: 14.2 }, { kind: 'tiny_step', t: 15.2 }, { kind: 'error', t: 18.2 }, { kind: 'bell', t: 22.8 }
  ],
  draw(ctx, t) {
    const camX = t < 15.0 ? 540 : lerp(540, 620, ramp(t, 15.0, 20.0));
    drawDesktopSkyAndParallax(ctx, camX, W, H, t, t > 14.5 ? 'denied' : 'neutral');

    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.translate(-camX, -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Towering NYE Clock Display overhead (23:59:50 -> 59)
    const sec = Math.min(59, 50 + Math.floor(t * 0.38));
    ctx.save();
    ctx.beginPath(); ctx.roundRect(350, GROUND_Y - 565, 380, 96, 22);
    ctx.fillStyle = '#0F172A'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#FACC15'; ctx.stroke();
    ctx.fillStyle = '#FDE047'; ctx.font = '900 44px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText(`23:59:${sec}`, 540, GROUND_Y - 502);
    ctx.restore();

    // Giant Progress Bar Chassis (elevated slightly at y = GROUND_Y - 340 so Robo stands below cleanly!)
    const shakeBar = t > 4.0 && t < 12.0 ? Math.sin(t * 44) * 5 : 0;
    const pct = t < 3.0 ? Math.round(lerp(94, 99, ramp(t, 0, 3.0))) : 99;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(230, GROUND_Y - 360 + shakeBar, 620, 128, 22);
    ctx.fillStyle = '#0F172A'; ctx.fill(); ctx.lineWidth = 6;
    ctx.strokeStyle = t > 14.5 ? '#EF4444' : '#38BDF8'; ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.fillRect(262, GROUND_Y - 284 + shakeBar, 556, 32);
    ctx.fillStyle = t > 14.5 ? '#EF4444' : '#38BDF8';
    ctx.fillRect(262, GROUND_Y - 284 + shakeBar, t > 14.5 ? 508 : 542, 32);

    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 24px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(t > 14.5 ? '2027 UPDATE: 99% — STOLEN!' : `2027 UPDATE: ${pct}%`, 540, GROUND_Y - 315 + shakeBar);
    ctx.restore();

    // Pixel pushing hard from Left, Byte tugging from Right, Robo operating magnetic jack below!
    drawGroundShadow(ctx, 200, GROUND_Y, 0, 48);
    drawPixel(ctx, {
      x: 195, y: GROUND_Y - 115, groundY: GROUND_Y, facing: 1,
      torsoTilt: t < 14.0 ? 0.38 : -0.2,
      footLTarget: { x: 160, y: GROUND_Y }, footRTarget: { x: 225, y: GROUND_Y },
      armRTarget: { x: 245, y: GROUND_Y - 260 },
      browType: t > 14.5 ? 'shock' : 'determined', mouthType: t > 14.5 ? 'shock' : 'pant'
    });

    drawGroundShadow(ctx, 885, GROUND_Y, 0, 48);
    drawByte(ctx, {
      x: 885, y: GROUND_Y - 115, groundY: GROUND_Y, facing: -1,
      torsoTilt: t < 14.0 ? 0.25 : 0.1,
      footLTarget: { x: 855, y: GROUND_Y }, footRTarget: { x: 915, y: GROUND_Y },
      armLTarget: { x: 840, y: GROUND_Y - 260 },
      browType: t > 14.5 ? 'shock' : 'determined', mouthType: t > 14.5 ? 'gasp' : 'pant'
    });

    drawGroundShadow(ctx, 540, GROUND_Y, 0, 56);
    drawRobo(ctx, {
      x: 540, groundY: GROUND_Y, facing: 1,
      eyeMode: t > 14.5 ? 'confused' : 'normal',
      ledMode: t > 14.5 ? 'idle' : 'granted',
      headTilt: t > 14.5 ? -0.18 : 0
    });

    // BUG leaps out from progress bar at 14.0s carrying glowing "1%" block & sprints away!
    if (t >= 14.0) {
      const bugX = lerp(780, 1180, ramp(t, 14.4, 20.8));
      const hop = t < 14.4 ? Math.sin(ramp(t, 14.0, 14.4) * Math.PI) * 140 : Math.abs(Math.sin(t * 16)) * 28;
      const by = t < 14.4 ? lerp(GROUND_Y - 240, GROUND_Y - 35, ramp(t, 14.0, 14.4)) : GROUND_Y - 35;
      drawBug(ctx, { x: bugX, y: by, hop, walkPhase: t * 24, jitter: t, carryingText: '1%' });
    }

    pva005Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, '99% WITH 9 SECONDS TO MIDNIGHT!', '#38BDF8');
    drawNextTeaserCard(ctx, t, 21.4, 'TOMORROW: 2027 FINALE!', 'Happy New Year Celebration — Catch That Bug! 🎉', '#FACC15');
  }
};

// ============================================================================
// PVA-006-V2 (2027-01-01): HAPPY NEW YEAR 2027! (Direct Celebration Finale!)
// ============================================================================
const pva006Vfx = new DeterministicVFX();
pva006Vfx.addSparks(7.2, 310, GROUND_Y - 80, 18, '#38BDF8', 6001);
pva006Vfx.addImpactStar(10.8, 740, GROUND_Y - 210, '#F472B6');
pva006Vfx.addSparks(12.2, 540, GROUND_Y - 460, 34, '#FACC15', 6002);

const pva006 = {
  id: 'PVA-006-V2',
  date: '2027-01-01',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-006-v2-happy-new-year-2027',
  title: 'Happy New Year 2027 From Pixel, Byte & Robo! 🎉',
  altTitles: [
    'Bug Tried Blocking 2027... So Cursor Catapulted Pixel! 😂',
    'HAPPY NEW YEAR 2027! Fireworks & Bug Smash Finale 🎆',
    'Wishing Every Developer A Bug-Free 2027! 🚀'
  ],
  fps: 60,
  durationSec: 25.0,
  thumbTime: 16.5,
  nextHook: 'WI-FI VS DATA',
  desc: 'Happy New Year 2027! Mischievous Bug tries trapping the giant New Year banner on "2026 STUCK", tossing glitch bombs downward until Cursor bends the desktop floor like a slingshot, launching Pixel into Bug to ignite blazing golden 2027 fireworks!',
  hashtags: '#HappyNewYear2027 #StickmanAnimation #CreativeCoding #Shorts #PixelDevUI',
  keywords: 'happy new year 2027 stickman animation, pixel byte robo fireworks, html5 canvas',
  pinnedComment: 'HAPPY NEW YEAR 2027!! 🎉 Wishing you clean builds, sharp ideas, and zero bugs all year! Tomorrow: Wi-Fi vs 5G Data!',
  igOpening: 'HAPPY NEW YEAR 2027!! Watch Cursor slingshot Pixel into 2027! 🎆😂',
  fbQuestion: 'What is your #1 coding or life goal for 2027?',
  audioEvents: [
    { kind: 'glitch', t: 0.4 }, { kind: 'step', t: 1.5 }, { kind: 'whoosh', t: 4.5 },
    { kind: 'spring', t: 7.2 }, { kind: 'impact', t: 10.8 }, { kind: 'chime', t: 12.2 },
    { kind: 'firework', t: 12.8 }, { kind: 'firework', t: 14.8 }, { kind: 'firework', t: 17.0 },
    { kind: 'firework', t: 19.4 }, { kind: 'bell', t: 22.8 }
  ],
  draw(ctx, t) {
    const camX = 540;
    const zoom = t >= 12.2 ? 0.94 : 1.0;
    const shake = t > 10.8 && t < 11.2 ? Math.sin(t * 95) * 20 : 0;

    drawDesktopSkyAndParallax(ctx, camX + shake, W, H, t, t >= 12.2 ? 'granted' : 'denied');

    // Layered Luminous Fireworks Trails in dark sky after 12.2s!
    if (t >= 12.2) {
      const shells = [
        { cx: 250, cy: 460, t0: 12.3, c: '#FACC15' },
        { cx: 820, cy: 420, t0: 14.0, c: '#38BDF8' },
        { cx: 540, cy: 360, t0: 15.8, c: '#F472B6' },
        { cx: 290, cy: 600, t0: 17.8, c: '#34D399' },
        { cx: 780, cy: 560, t0: 19.6, c: '#FB923C' }
      ];
      for (const sh of shells) {
        const age = t - sh.t0;
        if (age < 0 || age > 2.6) continue;
        const u = age / 2.6;
        ctx.save();
        ctx.globalAlpha = 1 - u;
        for (let k = 0; k < 24; k++) {
          const a = (k / 24) * Math.PI * 2;
          const r = easeOutCubic(Math.min(1, u * 1.4)) * 210;
          const x = sh.cx + Math.cos(a) * r;
          const y = sh.cy + Math.sin(a) * r + 85 * u * u;
          ctx.strokeStyle = sh.c;
          ctx.lineWidth = 4 * (1 - u * 0.5);
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(a) * 18, y - Math.sin(a) * 18);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(zoom, zoom);
    ctx.translate(-(camX + shake), -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Giant 2027 Neon Signboard above Plaza
    ctx.save();
    ctx.beginPath(); ctx.roundRect(190, GROUND_Y - 560, 700, 185, 30);
    ctx.fillStyle = '#0F172A'; ctx.fill(); ctx.lineWidth = 7;
    ctx.strokeStyle = t >= 12.2 ? '#FACC15' : '#EF4444'; ctx.stroke();
    ctx.textAlign = 'center';
    if (t < 12.2) {
      ctx.fillStyle = '#EF4444'; ctx.font = '900 44px Consolas, monospace';
      ctx.fillText('2026 STUCK!', 540, GROUND_Y - 472);
      ctx.fillStyle = '#FCA5A5'; ctx.font = 'bold 26px Inter, Arial, sans-serif';
      ctx.fillText('BUG JAMMED NEW YEAR!', 540, GROUND_Y - 418);
    } else {
      ctx.fillStyle = '#34D399'; ctx.font = '900 32px Inter, Arial, sans-serif';
      ctx.fillText('HAPPY NEW YEAR', 540, GROUND_Y - 498);
      ctx.fillStyle = '#FACC15'; ctx.font = '900 74px Inter, Arial, sans-serif';
      ctx.fillText('2027! 🎉', 540, GROUND_Y - 422);
    }
    ctx.restore();

    // Bug dodging on right until Pixel catapult-smashes him at 10.8s!
    if (t < 12.0) {
      const sq = t >= 10.7 ? clamp((t - 10.7) / 0.4, 0, 1) : 0;
      drawBug(ctx, {
        x: 740, y: GROUND_Y - 40, hop: t < 10.7 ? Math.abs(Math.sin(t * 7)) * 32 : 0,
        walkPhase: t * 14, jitter: t, squashed: sq, carryingText: sq < 0.3 ? 'BUG' : null
      });
    }

    // Cursor acts as catapult slingshot (5.0..10.5s)
    if (t >= 4.5 && t < 11.2) {
      drawCursor(ctx, {
        x: 310, y: t > 7.2 && t < 7.7 ? GROUND_Y - 105 : GROUND_Y - 56,
        angle: -0.9, clicking: t > 7.2 && t < 7.7 ? ramp(t, 7.2, 7.7) : 0
      });
    }

    let px = 220, py = GROUND_Y - 118, spin = 0;
    if (t < 7.2) {
      px = lerp(170, 310, ramp(t, 0, 4.5));
    } else if (t < 10.8) {
      const u = ramp(t, 7.2, 10.8);
      px = lerp(310, 740, u);
      py = GROUND_Y - 118 - Math.sin(u * Math.PI) * 330;
      spin = u * Math.PI * 4;
    } else {
      px = lerp(740, 430, easeOutCubic(ramp(t, 10.8, 13.0)));
      py = GROUND_Y - 118 - (t >= 13.0 ? Math.abs(Math.sin(t * 7.5)) * 42 : 0);
    }

    drawGroundShadow(ctx, px, GROUND_Y, Math.max(0, GROUND_Y - 118 - py), 52);
    drawPixel(ctx, {
      x: px, y: py, groundY: GROUND_Y, facing: t >= 13.0 ? 0 : 1, spinAngle: spin,
      armLTarget: t >= 13.0 ? { x: px - 112, y: py - 148 } : null,
      armRTarget: t >= 13.0 ? { x: px + 112, y: py - 148 } : null,
      browType: t >= 12.2 ? 'smug' : 'determined', mouthType: 'grin'
    });

    drawGroundShadow(ctx, 250, GROUND_Y, 0, 50);
    const byCheering = GROUND_Y - 118 - (t >= 13.0 ? Math.abs(Math.cos(t * 7.5)) * 36 : 0);
    drawByte(ctx, {
      x: 250, y: byCheering,
      groundY: GROUND_Y, facing: t >= 13.0 ? 0 : 1,
      armLTarget: t >= 13.0 ? { x: 250 - 112, y: byCheering - 148 } : null,
      armRTarget: t >= 13.0 ? { x: 250 + 112, y: byCheering - 148 } : null,
      mouthType: 'grin'
    });

    drawGroundShadow(ctx, 790, GROUND_Y, 0, 60);
    drawRobo(ctx, {
      x: 790, groundY: GROUND_Y, facing: t >= 13.0 ? 0 : -1,
      eyeMode: t >= 12.2 ? 'happy' : 'normal', ledMode: t >= 12.2 ? 'granted' : 'idle',
      armReach: t >= 13.0 ? 0.85 : 0
    });

    pva006Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'BUG BLOCKED 2027 — CATAPULT LAUNCH!', '#FACC15');
    drawNextTeaserCard(ctx, t, 21.8, 'NEXT: WI-FI VS 5G DATA!', 'Watch them toss your call back & forth! 📶', '#38BDF8');
  }
};

// ============================================================================
// PVA-007-V2 (2027-01-02): WI-FI VS 5G DATA (Volleyball Rally + Cookie Slam!)
// ============================================================================
const pva007Vfx = new DeterministicVFX();
pva007Vfx.addSparks(4.5, 420, GROUND_Y - 200, 14, '#38BDF8', 7001);
pva007Vfx.addSparks(9.2, 720, GROUND_Y - 200, 14, '#34D399', 7002);
pva007Vfx.addImpactStar(17.6, 560, GROUND_Y - 120, '#FACC15');
pva007Vfx.addDustBurst(17.6, 560, GROUND_Y, 22, 1, 7003);

const pva007 = {
  id: 'PVA-007-V2',
  date: '2027-01-02',
  slotDir: '01_Morning',
  repoSubpath: 'pixel-vs-digital-world/pva-007-v2-wifi-vs-data',
  title: 'Wi-Fi vs 5G Playing Volleyball With Your Video Call! 📶',
  altTitles: [
    'Turn Off Wi-Fi And 5G Drops... Every Single Time! 😂',
    'Pixel Sprints Back & Forth Catching One Data Packet!',
    'And Then "Accept All Cookies" Crushed Both Signals!'
  ],
  fps: 60,
  durationSec: 24.0,
  thumbTime: 10.6,
  nextHook: 'ACCEPT COOKIES',
  desc: 'Wi-Fi and 5G Signal icons literally bounce Pixel’s glowing video packet back and forth while Pixel and Byte dive across the floor trying to grab it — until a massive ACCEPT ALL COOKIES banner drops flat on all of them!',
  hashtags: '#WifiVsData #StickmanAnimation #CreativeCoding #Shorts #PixelDevUI',
  keywords: 'wifi vs 5g animation, pixel byte dive catch, accept cookies anvil, html5 canvas',
  pinnedComment: 'Switch to Data -> slower! Switch to Wi-Fi -> disconnected! 😂 Tomorrow: Pixel vs Accept Cookies!',
  igOpening: 'Wi-Fi and 5G whenever your upload hits 98%... 📶😭',
  fbQuestion: 'Which one betrays you more often: home Wi-Fi or 5G?',
  audioEvents: [
    { kind: 'step', t: 0.2 }, { kind: 'pop', t: 3.5, f0: 420, f1: 780 },
    { kind: 'pop', t: 6.0, f0: 780, f1: 420 }, { kind: 'pop', t: 9.2, f0: 460, f1: 860 },
    { kind: 'whoosh', t: 12.2 }, { kind: 'whoosh', t: 16.8 }, { kind: 'impact', t: 17.6 },
    { kind: 'bell', t: 21.8 }
  ],
  draw(ctx, t) {
    const camX = 560;
    const shake = t > 17.6 && t < 18.0 ? Math.sin(t * 95) * 20 : 0;
    drawDesktopSkyAndParallax(ctx, camX + shake, W, H, t, t > 17.6 ? 'denied' : 'neutral');

    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.translate(-(camX + shake), -1060);
    drawWorldFloor(ctx, GROUND_Y, camX);

    // Living Wi-Fi (x=280) & 5G (x=840) animated characters
    const wBounce = Math.abs(Math.sin(t * 7.5)) * 20;
    const dBounce = Math.abs(Math.cos(t * 7.5)) * 20;
    ctx.save();
    ctx.translate(280, GROUND_Y - 115 - wBounce);
    for (let k = 1; k <= 3; k++) {
      ctx.beginPath(); ctx.arc(0, 35, k * 25, Math.PI * 1.2, Math.PI * 1.8);
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 10; ctx.stroke();
    }
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 24px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('WI-FI', 0, 75);
    ctx.restore();

    ctx.save();
    ctx.translate(840, GROUND_Y - 115 - dBounce);
    for (let b = 0; b < 4; b++) {
      ctx.fillStyle = '#34D399';
      ctx.beginPath(); ctx.roundRect(-36 + b * 22, 36 - b * 16, 16, 20 + b * 16, 5); ctx.fill();
    }
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 24px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('5G DATA', 10, 75);
    ctx.restore();

    // Packet tossed back & forth across court
    const ping = (Math.sin(t * 2.8) + 1) * 0.5;
    if (t < 17.6) {
      const pktX = lerp(310, 800, ping);
      const pktY = GROUND_Y - 180 - Math.sin(ping * Math.PI) * 210;
      ctx.beginPath(); ctx.arc(pktX, pktY, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#FACC15'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#0D1326'; ctx.stroke();
      ctx.fillStyle = '#0D1326'; ctx.font = 'bold 14px Consolas, monospace'; ctx.textAlign = 'center';
      ctx.fillText('4K', pktX, pktY + 5);
    }

    // Giant "ACCEPT ALL COOKIES" Slab slams down at 16.9..17.6s!
    if (t >= 16.8) {
      const cy = lerp(-800, GROUND_Y - 250, easeInCubic(ramp(t, 16.8, 17.6)));
      ctx.save();
      ctx.beginPath(); ctx.roundRect(280, cy, 560, 250, 24);
      ctx.fillStyle = '#0F172A'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#F59E0B'; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '900 34px Inter, Arial, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('ACCEPT ALL COOKIES?', 560, cy + 95);
      ctx.beginPath(); ctx.roundRect(410, cy + 140, 300, 62, 16);
      ctx.fillStyle = '#10B981'; ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.font = '900 28px Inter, Arial, sans-serif';
      ctx.fillText('ALLOW ALL', 560, cy + 180);
      ctx.restore();
    }

    // Pixel chases the bounced packet back & forth while Byte leaps to intercept!
    const px = t < 17.0 ? lerp(380, 720, ping) : 410;
    const gP = t < 17.0 ? computeWorldLockedGait(px, GROUND_Y, 85, 42, ping > 0.5 ? 1 : -1) : null;
    drawGroundShadow(ctx, px, GROUND_Y, 0, 50);
    drawPixel(ctx, {
      x: px, y: gP ? GROUND_Y - 118 + gP.bobY : GROUND_Y - 118, groundY: GROUND_Y,
      facing: ping > 0.5 ? 1 : -1,
      footLTarget: gP ? gP.leftFoot : null, footRTarget: gP ? gP.rightFoot : null,
      armRTarget: { x: px + (ping > 0.5 ? 40 : -40), y: GROUND_Y - 240 },
      browType: t > 17.5 ? 'shock' : 'determined', mouthType: t > 17.5 ? 'shock' : 'pant'
    });

    drawGroundShadow(ctx, 680, GROUND_Y, 0, 50);
    drawByte(ctx, {
      x: 680, y: GROUND_Y - 118 - (t < 17.0 ? Math.abs(Math.sin(t * 5.6)) * 55 : 0),
      groundY: GROUND_Y, facing: -1,
      browType: t > 17.5 ? 'shock' : 'curious', mouthType: t > 17.5 ? 'gasp' : 'grin'
    });

    pva007Vfx.drawWorldSpace(ctx, t, GROUND_Y);
    ctx.restore();

    drawHookPill(ctx, t, 'WI-FI VS 5G — WHO HAS YOUR DATA?!', '#38BDF8');
    drawNextTeaserCard(ctx, t, 20.8, 'NEXT: ACCEPT COOKIES!', 'Pixel tries feeding real cookies to the screen! 🍪', '#F59E0B');
  }
};

export const SERIES_A_EPISODES = [pva002, pva003, pva004, pva005, pva006, pva007];
