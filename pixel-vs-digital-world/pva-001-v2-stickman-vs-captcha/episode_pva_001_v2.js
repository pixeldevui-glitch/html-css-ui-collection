/**
 * PixelDev UI V2.0 — Episode PVA-001-V2: "STICKMAN VS CAPTCHA"
 * Deterministic 28.0-second choreographed animation driven by pure time `t`.
 */

import {
  clamp, lerp, ramp, easeInOut, easeOutCubic, easeInCubic, easeOutBack, easeOutBounce
} from './engine/math.js';
import {
  computeWorldLockedGait, drawGroundShadow, drawPixel, drawRobo, drawLeggedCheckbox
} from './engine/rig.js';
import { DeterministicVFX, drawSpeedLines } from './engine/particles.js';
import {
  drawDesktopSkyAndParallax, drawWorldFloor, drawStreetProps, drawCaptchaGate, drawNextEpisodeTeaser
} from './engine/world.js';

export const DURATION_SEC = 28.0;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const GROUND_Y = 1280;

const GATE_X = 1020;
const DOCK_CB_X = GATE_X - 148 + 54; // 926
const DOCK_CB_Y = GROUND_Y - 560 + 225 + 95; // 1040

function buildVFX() {
  const vfx = new DeterministicVFX();
  // Opening sprint footprints
  for (let st = 0.15; st <= 1.75; st += 0.25) {
    vfx.addDustBurst(st, 100 + st * 400, GROUND_Y, 4, -1, Math.floor(st * 100));
  }
  // Giant Gate Crash impact (1.48s)
  vfx.addDustBurst(1.48, GATE_X - 110, GROUND_Y, 14, -1, 1481);
  vfx.addDustBurst(1.48, GATE_X + 110, GROUND_Y, 14, 1, 1482);
  vfx.addSparks(1.48, GATE_X, GROUND_Y - 12, 18, '#38BDF8', 1483);

  // Skid dust around Pixel's boots (2.0..2.75s)
  for (let st = 2.0; st <= 2.65; st += 0.16) {
    vfx.addDustBurst(st, 855, GROUND_Y, 5, 1, Math.floor(st * 300));
  }

  // Checkbox pop & dash (5.8s)
  vfx.addSparks(5.82, DOCK_CB_X, DOCK_CB_Y, 12, '#38BDF8', 582);
  vfx.addDustBurst(6.15, 890, GROUND_Y, 6, 1, 615);

  // Folder jump takeoff & landing (8.95s, 9.75s)
  vfx.addDustBurst(8.95, 420, GROUND_Y, 8, 1, 895);
  vfx.addDustBurst(9.75, 130, GROUND_Y, 10, 1, 975);

  // Browser window slide sparks (10.4..11.1s)
  for (let st = 10.42; st <= 11.05; st += 0.16) {
    vfx.addSparks(st, lerp(-40, -390, (st - 10.4) / 0.7), GROUND_Y - 6, 4, '#FB923C', Math.floor(st * 500));
  }

  // Spring compression & BOING launch (13.68s) — sparks pushed slightly aside so spring coil stays visible!
  vfx.addSparks(13.68, -830, GROUND_Y - 18, 12, '#FACC15', 1368);
  vfx.addImpactStar(13.72, -740, GROUND_Y - 95, '#38BDF8');

  // Crash into digital file stack (14.55s)
  vfx.addImpactStar(14.55, 620, GROUND_Y - 90, '#FDE047');
  vfx.addDustBurst(14.55, 620, GROUND_Y, 16, 1, 1455);
  vfx.addSparks(14.55, 620, GROUND_Y - 60, 18, '#F472B6', 1456);

  // Robo tap sparkle (19.25s) & Access Granted burst (20.05s)
  vfx.addSparks(19.25, 895, GROUND_Y - 46, 10, '#66FFE1', 1925);
  vfx.addSparks(20.05, GATE_X, GROUND_Y - 280, 18, '#34D399', 2005);

  // Gate Slam Shutdown Denied (24.08s)
  vfx.addDustBurst(24.08, GATE_X - 80, GROUND_Y, 12, -1, 2408);
  vfx.addSparks(24.08, GATE_X - 30, GROUND_Y - 12, 20, '#EF4444', 2409);

  return vfx;
}

const VFX = buildVFX();

function computeTimeline(t) {
  // ---- PIXEL KINEMATICS & ACTING ----
  let px = 100;
  let py = GROUND_Y - 118;
  let pFacing = 1;
  let pScaleX = 1;
  let pScaleY = 1;
  let pTorsoTilt = 0.22;
  let pHeadTilt = 0;
  let pEyeX = 0.6;
  let pEyeY = 0;
  let pEyeScale = 1;
  let pBrow = 'determined';
  let pMouth = 'grin';
  let pSpin = 0;
  let pSweat = 0;
  let footL = null;
  let footR = null;
  let armL = null;
  let armR = null;
  let speedIntensity = 0;

  const naturalBlink = Math.max(0, Math.cos(t * 2.7)) ** 64;
  let pBlink = naturalBlink;

  if (t < 1.85) {
    // 0-1.85s: Sprint full speed RIGHT cleanly from open street (-40) past props up to x=800
    px = lerp(-40, 800, easeOutCubic(ramp(t, 0, 1.85)));
    const gait = computeWorldLockedGait(px, GROUND_Y, 96, 56, 1);
    footL = gait.leftFoot;
    footR = gait.rightFoot;
    py = GROUND_Y - 116 + gait.bobY;
    pTorsoTilt = 0.34;
    const armSwing = Math.sin((px / 96) * Math.PI) * 52;
    armL = { x: px - armSwing, y: py - 24 + Math.abs(armSwing) * 0.2 };
    armR = { x: px + armSwing, y: py - 24 + Math.abs(armSwing) * 0.2 };
    speedIntensity = t < 1.48 ? 0.65 : 0.25;
    if (t > 1.35) {
      pBrow = 'shock';
      pMouth = 'gasp';
      pEyeScale = 1.25;
    }
  } else if (t < 2.85) {
    // 1.85-2.85s: Dramatic skid stop!
    const u = easeOutCubic(ramp(t, 1.85, 2.75));
    px = lerp(800, 855, u);
    pTorsoTilt = lerp(0.3, -0.34, ramp(t, 1.85, 2.35)) * (1 - 0.55 * ramp(t, 2.4, 2.85));
    py = GROUND_Y - 108;
    pScaleX = 1.08;
    pScaleY = 0.92;
    footL = { x: px + 46, y: GROUND_Y };
    footR = { x: px - 22, y: GROUND_Y };
    armL = { x: px - 58, y: py - 44 };
    armR = { x: px + 48, y: py - 66 };
    pBrow = 'shock';
    pMouth = 'gasp';
    pEyeScale = 1.2;
  } else if (t < 5.0) {
    // 2.85-5.0s: Recover, stare curiously at "I'm not a robot"
    px = lerp(855, 868, easeInOut(ramp(t, 2.85, 3.6)));
    py = GROUND_Y - 118 + Math.sin(t * 4) * 2;
    pTorsoTilt = lerp(-0.1, 0.14, ramp(t, 2.85, 3.5));
    footL = { x: px - 24, y: GROUND_Y };
    footR = { x: px + 24, y: GROUND_Y };
    armL = { x: px - 38, y: py - 10 }; // hand on hip!
    armR = { x: px + 36, y: py - 58 }; // scratching chin/looking
    pBrow = 'curious';
    pMouth = 'flat';
    pHeadTilt = -0.1;
    pEyeY = -0.45;
  } else if (t < 6.0) {
    // 5.0-6.0s: Step slightly closer & reach toward Checkbox (926, 1040)
    const reach = easeInOut(ramp(t, 5.0, 5.75));
    px = lerp(868, 874, reach);
    py = GROUND_Y - 118;
    pTorsoTilt = lerp(0.14, 0.25, reach);
    footL = { x: px - 26, y: GROUND_Y };
    footR = { x: px + 28, y: GROUND_Y };
    armL = { x: px - 40, y: py - 18 };
    armR = { x: lerp(px + 38, DOCK_CB_X - 18, reach), y: lerp(py - 28, DOCK_CB_Y, reach) };
    pBrow = t > 5.78 ? 'shock' : 'curious';
    pMouth = t > 5.78 ? 'gasp' : 'grin';
    if (t > 5.78) {
      pEyeScale = 1.35;
      pScaleX = 0.92;
      pScaleY = 1.08;
    }
  } else if (t < 6.9) {
    // 6.0-6.9s: Checkbox pops legs & dashes past Pixel's boots! Pixel recoils RIGHT in shock & whips LEFT
    px = lerp(870, 900, ramp(t, 5.95, 6.45));
    const hop = Math.sin(ramp(t, 6.0, 6.55) * Math.PI) * 52;
    py = GROUND_Y - 118 - hop;
    pFacing = t < 6.65 ? -1 : -1;
    pBrow = 'shock';
    pMouth = 'shock';
    pEyeScale = 1.4;
    pEyeX = -0.8;
    pEyeY = 0.4;
    pSweat = 2;
    footL = { x: px - 28, y: GROUND_Y - hop * 0.7 };
    footR = { x: px + 28, y: GROUND_Y - hop * 1.1 };
    armL = { x: px - 58, y: py - 68 };
    armR = { x: px + 58, y: py - 68 };
  } else if (t < 8.95) {
    // 6.9-8.95s: Chase Checkbox LEFT toward giant Folder (x=220..388)!
    pFacing = -1;
    px = lerp(860, 425, ramp(t, 6.9, 8.95));
    const gait = computeWorldLockedGait(px, GROUND_Y, 96, 52, -1);
    footL = gait.leftFoot;
    footR = gait.rightFoot;
    py = GROUND_Y - 116 + gait.bobY;
    pTorsoTilt = -0.35;
    const armSwing = Math.sin((px / 96) * Math.PI) * 52;
    armL = { x: px - armSwing, y: py - 24 };
    armR = { x: px + armSwing, y: py - 24 };
    pBrow = 'determined';
    pMouth = 'pant';
    speedIntensity = 0.6;
  } else if (t < 9.95) {
    // 8.95-9.95s: Anticipation + Athletic Leap over Folder (x=220..388)!
    pFacing = -1;
    if (t < 9.1) {
      // Anticipation crouch
      const c = ramp(t, 8.95, 9.1);
      px = lerp(425, 412, c);
      py = GROUND_Y - 92;
      pScaleX = 1.15;
      pScaleY = 0.85;
      pTorsoTilt = -0.45;
      footL = { x: px - 20, y: GROUND_Y };
      footR = { x: px + 24, y: GROUND_Y };
      armL = { x: px + 44, y: py - 10 };
      armR = { x: px + 52, y: py - 18 };
    } else if (t < 9.75) {
      // Mid-air arc over folder!
      const u = ramp(t, 9.1, 9.75);
      px = lerp(412, 130, u);
      const arc = Math.sin(u * Math.PI) * 245;
      py = GROUND_Y - 122 - arc;
      pTorsoTilt = lerp(-0.4, 0.15, u);
      pScaleX = 0.94;
      pScaleY = 1.07;
      footL = { x: px - 36, y: py + 86 };
      footR = { x: px + 36, y: py + 72 };
      armL = { x: px - 58, y: py - 68 };
      armR = { x: px + 52, y: py - 58 };
    } else {
      // Landing compression squash
      const u = ramp(t, 9.75, 9.95);
      px = lerp(130, 95, u);
      py = GROUND_Y - 96;
      pScaleX = 1.16;
      pScaleY = 0.86;
      footL = { x: px - 22, y: GROUND_Y };
      footR = { x: px + 22, y: GROUND_Y };
      armL = { x: px - 42, y: py - 18 };
      armR = { x: px + 42, y: py - 18 };
    }
    pBrow = 'determined';
    pMouth = 'pant';
    speedIntensity = 0.7;
  } else if (t < 10.38) {
    // 9.95-10.38s: Sprint to Window
    pFacing = -1;
    px = lerp(95, -40, ramp(t, 9.95, 10.38));
    const gait = computeWorldLockedGait(px, GROUND_Y, 92, 48, -1);
    footL = gait.leftFoot;
    footR = gait.rightFoot;
    py = GROUND_Y - 116 + gait.bobY;
    pTorsoTilt = -0.36;
    speedIntensity = 0.65;
  } else if (t < 11.2) {
    // 10.38-11.2s: Sleek low Baseball Slide underneath SYSTEM.EXE floating window (-340..-80, 148px clearance)!
    pFacing = -1;
    const u = ramp(t, 10.38, 11.2);
    px = lerp(-40, -400, easeOutCubic(u));
    py = GROUND_Y - 36;
    pTorsoTilt = 1.24; // horizontal baseball slide!
    pHeadTilt = -0.7;
    footL = { x: px - 92, y: GROUND_Y - 6 };
    footR = { x: px - 76, y: GROUND_Y - 22 };
    armL = { x: px + 58, y: GROUND_Y - 12 };
    armR = { x: px + 42, y: GROUND_Y - 36 };
    pBrow = 'determined';
    pMouth = 'grin';
    speedIntensity = 0.85;
  } else if (t < 12.45) {
    // 11.2-12.45s: Pop up, sprint to leap position, deep crouch!
    pFacing = -1;
    if (t < 12.1) {
      px = lerp(-400, -610, ramp(t, 11.2, 12.1));
      const gait = computeWorldLockedGait(px, GROUND_Y, 92, 48, -1);
      footL = gait.leftFoot;
      footR = gait.rightFoot;
      py = GROUND_Y - 116 + gait.bobY;
      pTorsoTilt = -0.34;
    } else {
      const c = ramp(t, 12.1, 12.45);
      px = -610;
      py = GROUND_Y - lerp(116, 86, c);
      pScaleX = 1.18;
      pScaleY = 0.82;
      pTorsoTilt = -0.5;
      footL = { x: px - 22, y: GROUND_Y };
      footR = { x: px + 26, y: GROUND_Y };
      armL = { x: px + 48, y: py - 10 };
      armR = { x: px + 58, y: py - 16 };
    }
    pBrow = 'determined';
    pMouth = 'grin';
    speedIntensity = 0.65;
  } else if (t < 13.5) {
    // 12.45-13.5s: Dive-leap straight onto Checkbox at x = -810!
    pFacing = -1;
    const u = ramp(t, 12.45, 13.5);
    px = lerp(-610, -810, u);
    const arc = Math.sin(u * Math.PI) * 195;
    py = lerp(GROUND_Y - 96, GROUND_Y - 90, u) - arc;
    pTorsoTilt = lerp(-0.65, -0.95, u);
    footL = { x: px + 58, y: py + 44 };
    footR = { x: px + 46, y: py + 62 };
    armL = { x: px - 64, y: py - 38 };
    armR = { x: px - 70, y: py - 24 };
    pBrow = 'determined';
    pMouth = 'gasp';
    speedIntensity = 0.85;
  } else if (t < 13.72) {
    // 13.5-13.72s: Squashed together on top of spring Checkbox!
    pFacing = -1;
    px = -810;
    py = GROUND_Y - 76;
    pScaleX = 1.24;
    pScaleY = 0.78;
    footL = { x: px - 24, y: GROUND_Y - 22 };
    footR = { x: px + 24, y: GROUND_Y - 22 };
    pBrow = 'shock';
    pMouth = 'shock';
    pEyeScale = 1.3;
  } else if (t < 14.55) {
    // 13.72-14.55s: SPRING BOING launch backward RIGHT (+X) into Digital File Stack (x=620)!
    const u = ramp(t, 13.72, 14.55);
    px = lerp(-810, 620, u);
    const arc = Math.sin(u * Math.PI) * 440;
    py = GROUND_Y - 125 - arc;
    pFacing = 1;
    pSpin = u * Math.PI * 4.2;
    footL = { x: px - 38, y: py + 62 };
    footR = { x: px + 38, y: py + 52 };
    armL = { x: px - 60, y: py - 60 };
    armR = { x: px + 60, y: py - 60 };
    pBrow = 'shock';
    pMouth = 'shock';
    pEyeScale = 1.4;
    speedIntensity = 1.0;
  } else if (t < 22.6) {
    // 14.55-22.6s: Dazed Pixel sitting in scattered digital files (x=590), then points at Checkbox (16.9..19.4), watches Robo!
    px = 590;
    const bounce = Math.abs(Math.sin(ramp(t, 14.55, 15.1) * Math.PI * 2)) * 28 * (1 - ramp(t, 14.55, 15.1));
    py = GROUND_Y - 46 - bounce;
    pFacing = 1;
    pTorsoTilt = t < 16.8 ? -0.18 + Math.sin(t * 9) * 0.05 : 0.16;
    footL = { x: px + 44, y: GROUND_Y - 4 };
    footR = { x: px + 66, y: GROUND_Y - 6 };
    armL = { x: px - 42, y: GROUND_Y - 6 };

    if (t < 16.8) {
      pBrow = 'dazed';
      pMouth = 'wavy';
      pEyeX = Math.sin(t * 7);
      armR = { x: px + 32, y: py - 56 };
    } else if (t < 19.8) {
      // Points frantically toward Checkbox & Robo!
      armR = { x: px + 96, y: py - 52 + Math.sin(t * 16) * 8 };
      pBrow = 'shock';
      pMouth = 'gasp';
      pEyeX = 0.8;
    } else {
      // Amazed as ACCESS GRANTED opens!
      armR = { x: px + 46, y: py - 24 };
      pBrow = 'shock';
      pMouth = 'gasp';
      pEyeScale = 1.25;
      pEyeX = 0.85;
    }
  } else if (t < 24.08) {
    // 22.6-24.08s: Pixel hops up excitedly and struts confidently RIGHT toward open Gate!
    if (t < 23.0) {
      const u = ramp(t, 22.6, 23.0);
      px = lerp(590, 620, u);
      py = GROUND_Y - lerp(46, 118, u) - Math.sin(u * Math.PI) * 55;
      footL = { x: px - 22, y: GROUND_Y };
      footR = { x: px + 22, y: GROUND_Y };
      pMouth = 'grin';
      pBrow = 'smug';
    } else {
      const u = ramp(t, 23.0, 24.05);
      px = lerp(620, 880, u);
      const gait = computeWorldLockedGait(px, GROUND_Y, 82, 40, 1);
      footL = gait.leftFoot;
      footR = gait.rightFoot;
      py = GROUND_Y - 118 + gait.bobY;
      pTorsoTilt = -0.08; // chest-out smug strut!
      const sw = Math.sin((px / 82) * Math.PI) * 38;
      armL = { x: px - sw, y: py - 28 };
      armR = { x: px + sw, y: py - 28 };
      pBrow = 'smug';
      pMouth = 'smug';
    }
  } else {
    // 24.08-28.0s: Gate SLAMS SHUT in front of Pixel! Recoil -> Deadpan slow turn to camera!
    px = lerp(880, 848, easeOutCubic(ramp(t, 24.08, 24.3)));
    const recoil = Math.sin(ramp(t, 24.08, 24.45) * Math.PI) * 18;
    py = GROUND_Y - 118;
    pTorsoTilt = lerp(-0.18, 0, ramp(t, 24.3, 25.0));
    footL = { x: px - 26, y: GROUND_Y };
    footR = { x: px + 26, y: GROUND_Y };
    armL = { x: px - 42 - recoil, y: py - 10 };
    armR = { x: px + 42 + recoil, y: py - 10 };

    // Slow comedic turn toward the camera (24.85 -> 25.65s): facing smoothly becomes 0!
    pFacing = 1 - easeInOut(ramp(t, 24.85, 25.65));
    pBrow = 'shock';
    pMouth = t > 24.9 ? 'shock' : 'gasp';
    pEyeScale = t > 24.9 ? 1.48 : 1.25;
    pEyeX = lerp(0.85, 0, ramp(t, 24.85, 25.65));
    pEyeY = t > 26.0 ? -0.55 : 0; // glances up slightly when Wrong Password window drops!
    pBlink = t > 25.8 && t < 25.95 ? 1 : 0;
  }

  // ---- LEGGED CHECKBOX KINEMATICS ----
  let cbDocked = t < 5.75;
  let cbX = DOCK_CB_X;
  let cbY = DOCK_CB_Y;
  let cbLegs = 0;
  let cbPhase = 0;
  let cbFacing = -1;
  let cbSqX = 1;
  let cbSqY = 1;
  let cbSpring = 0;
  let cbChecked = t > 19.35 ? ramp(t, 19.35, 19.75) : 0;

  if (t >= 5.75 && t < 6.45) {
    // Pops legs & leaps cleanly LEFT onto open street (x=725) ahead of shocked Pixel!
    const u = ramp(t, 5.75, 6.45);
    cbLegs = clamp(u * 3, 0, 1);
    cbX = lerp(DOCK_CB_X, 690, u);
    cbY = lerp(DOCK_CB_Y, GROUND_Y - 56, easeInCubic(u)) - Math.sin(u * Math.PI) * 110;
    cbPhase = t * 22;
  } else if (t >= 6.45 && t < 12.0) {
    // Runs LEFT across icons, folder, browser window!
    cbLegs = 1;
    cbFacing = -1;
    const u = ramp(t, 6.45, 12.0);
    cbX = lerp(690, -810, u);
    // Little hop over Folder (x=220..388, around t=8.4..9.0)
    const folderHop = t > 8.1 && t < 8.9 ? Math.sin(ramp(t, 8.1, 8.9) * Math.PI) * 165 : 0;
    const dashHop = Math.abs(Math.sin(t * 14)) * 18;
    cbY = GROUND_Y - 56 - folderHop - dashHop;
    cbPhase = t * 24;
  } else if (t >= 12.0 && t < 13.48) {
    // Cornered at -810 near Recycle Bin! Nervous bounces facing Pixel!
    cbLegs = 1;
    cbFacing = 1;
    cbX = -810;
    cbY = GROUND_Y - 56 - Math.abs(Math.sin(t * 10)) * 14;
  } else if (t >= 13.48 && t < 13.72) {
    // Compresses like a spring under Pixel!
    const c = Math.sin(ramp(t, 13.48, 13.72) * Math.PI);
    cbLegs = 1;
    cbFacing = 1;
    cbX = -810;
    cbY = GROUND_Y - 40 + c * 16;
    cbSqX = 1 + c * 0.55;
    cbSqY = 1 - c * 0.56;
    cbSpring = c;
  } else if (t >= 13.72 && t < 15.8) {
    // After launching Pixel, Checkbox casually jogs back RIGHT to the Gate plaza (x=905)!
    const u = easeInOut(ramp(t, 13.85, 15.75));
    cbLegs = 1;
    cbFacing = 1;
    cbX = lerp(-810, 905, u);
    cbY = GROUND_Y - 56 - Math.abs(Math.sin(t * 16)) * 16;
    cbPhase = t * 18;
  } else if (t >= 15.8 && t < 20.05) {
    // Waits near Gate plaza; turns bright green checkmark when Robo taps it at 19.25s!
    cbLegs = 1;
    cbFacing = -1;
    cbX = 905;
    const tapBounce = t >= 19.22 && t <= 19.52 ? Math.sin(ramp(t, 19.22, 19.52) * Math.PI) : 0;
    cbSqX = 1 + tapBounce * 0.25;
    cbSqY = 1 - tapBounce * 0.22;
    cbY = GROUND_Y - 56 + tapBounce * 8;
  } else if (t >= 20.05) {
    // Hops cleanly up/away inside the ascending Gate so street stays uncluttered for Pixel's final strut & shock!
    const hopOut = ramp(t, 20.05, 20.65);
    cbLegs = 0;
    cbX = lerp(905, GATE_X, hopOut);
    cbY = lerp(GROUND_Y - 56, GROUND_Y - 460, easeInCubic(hopOut));
    cbSqX = clamp(1 - hopOut, 0, 1);
    cbSqY = clamp(1 - hopOut, 0, 1);
  }

  // ---- ROBO KINEMATICS (16.0..23.2s) ----
  let rVisible = t >= 16.0 && t <= 23.8;
  let rX = 240;
  let rWalking = false;
  let rWalkPhase = 0;
  let rHeadTilt = 0;
  let rEyeMode = 'normal';
  let rArmReach = 0;
  let rLed = t >= 19.4 ? 'granted' : 'idle';
  let rAntLag = 0;
  let rBob = Math.sin(t * 4.5) * 3;

  if (t >= 16.0 && t < 18.0) {
    const u = easeOutCubic(ramp(t, 16.0, 18.0));
    rX = lerp(240, 792, u);
    rWalking = true;
    rWalkPhase = t * 9;
    rAntLag = -14;
  } else if (t >= 18.0 && t < 18.8) {
    // Pauses, tilts head in confusion ("?")
    rX = 792;
    rHeadTilt = -0.18 * Math.sin(ramp(t, 18.0, 18.8) * Math.PI);
    rEyeMode = 'confused';
    rAntLag = rHeadTilt * 45;
  } else if (t >= 18.8 && t < 19.9) {
    // Gently extends arm and taps Checkbox!
    rX = 792;
    const tap = t < 19.3 ? easeInOut(ramp(t, 18.8, 19.25)) : 1 - easeInOut(ramp(t, 19.35, 19.85));
    rArmReach = tap;
    rEyeMode = t >= 19.35 ? 'happy' : 'normal';
  } else if (t >= 19.9 && t < 20.6) {
    rX = 792;
    rEyeMode = 'happy';
  } else if (t >= 20.6) {
    // Casually walks RIGHT through the open Gate!
    const u = ramp(t, 20.6, 23.4);
    rX = lerp(792, 1460, u);
    rWalking = true;
    rWalkPhase = t * 8.5;
    rEyeMode = 'happy';
    rAntLag = -12;
  }

  // ---- CAPTCHA GATE KINEMATICS ----
  let gateDrop = -1200;
  let gateOpen = 0;
  let gateStatus = 'prompt';
  if (t >= 1.15 && t < 1.48) {
    gateDrop = lerp(-1200, 0, easeInCubic(ramp(t, 1.15, 1.48)));
  } else if (t >= 1.48) {
    gateDrop = 0;
  }

  if (t >= 20.0 && t < 23.85) {
    gateStatus = 'granted';
    gateOpen = easeOutCubic(ramp(t, 20.05, 20.95));
  } else if (t >= 23.85 && t < 24.08) {
    gateStatus = 'granted';
    gateOpen = lerp(1, 0, easeInCubic(ramp(t, 23.85, 24.08)));
  } else if (t >= 24.08) {
    gateStatus = 'denied';
    gateOpen = 0;
  }

  // ---- DYNAMIC MOTIVATED CAMERA CHOREOGRAPHY (7 SHOTS) ----
  let camX = 520;
  let camY = 1090;
  let zoom = 1.0;
  let shakeX = 0;
  let shakeY = 0;

  if (t < 2.0) {
    // Shot 1: Wide Desktop Sprint tracking Pixel -> Gate Crash
    camX = lerp(120, 760, ramp(t, 0, 1.85));
    camY = 1085;
    zoom = 0.98;
  } else if (t < 5.95) {
    // Shot 2: Push in tightly toward Pixel + Gate Screen ("I'm not a robot")
    const u = easeInOut(ramp(t, 2.0, 3.2));
    camX = lerp(760, 920, u);
    camY = lerp(1085, 1020, u);
    zoom = lerp(0.98, 1.36, u);
  } else if (t < 6.85) {
    // Shot 3: Quick whip pull-out as Checkbox dashes under Pixel
    const u = easeOutCubic(ramp(t, 5.95, 6.7));
    camX = lerp(920, 740, u);
    camY = lerp(1020, 1075, u);
    zoom = lerp(1.36, 1.04, u);
  } else if (t < 13.6) {
    // Shot 4: Continuous Tracking Camera following Chase LEFT across desktop city!
    camX = clamp(px - 70, -710, 740);
    camY = lerp(1075, 1055, ramp(t, 8.8, 9.6));
    zoom = 1.02;
  } else if (t < 15.8) {
    // Shot 5: Rapid zoom-out whip tracking Pixel launched into File Stack!
    const u = ramp(t, 13.68, 14.58);
    camX = clamp(lerp(-710, 720, u), -710, 780);
    camY = 1050;
    zoom = lerp(1.02, 0.9, Math.sin(u * Math.PI));
  } else if (t < 22.8) {
    // Shot 6: Framed Medium-Wide of Gate Plaza for Robo's entrance, gentle tap & walk-through
    camX = lerp(720, 860, easeInOut(ramp(t, 16.0, 20.6)));
    camY = 1065;
    zoom = 0.96;
  } else if (t < 24.8) {
    // Shot 7: Pixel struts forward -> SLAM SHUT!
    camX = lerp(860, 910, ramp(t, 22.8, 24.1));
    camY = 1065;
    zoom = lerp(0.96, 1.12, ramp(t, 23.0, 24.1));
  } else {
    // Shot 8: Slow comedic zoom-in on Pixel's shocked camera turn + Next Episode modal!
    const u = easeInOut(ramp(t, 24.85, 25.8));
    camX = lerp(910, px + 10, u);
    camY = lerp(1065, 1085, u);
    zoom = lerp(1.12, 1.38, u);
  }

  // Impact Camera Shakes (Strictly motivated at exact crash moments!)
  const shakeEvents = [
    { t0: 1.48, dur: 0.36, mag: 24 },
    { t0: 13.48, dur: 0.2, mag: 12 },
    { t0: 14.55, dur: 0.35, mag: 22 },
    { t0: 24.08, dur: 0.42, mag: 28 },
    { t0: 26.25, dur: 0.22, mag: 10 }
  ];
  for (const sh of shakeEvents) {
    if (t >= sh.t0 && t <= sh.t0 + sh.dur) {
      const decay = 1 - (t - sh.t0) / sh.dur;
      shakeX += Math.sin(t * 95) * sh.mag * decay;
      shakeY += Math.cos(t * 112) * sh.mag * 0.8 * decay;
    }
  }

  const gateMood = gateStatus === 'granted' ? 'granted' : gateStatus === 'denied' ? 'denied' : 'neutral';

  return {
    camX: camX + shakeX,
    camY: camY + shakeY,
    zoom,
    gateMood,
    speedIntensity,
    pixel: {
      x: px, y: py, groundY: GROUND_Y, facing: pFacing,
      scaleX: pScaleX, scaleY: pScaleY, torsoTilt: pTorsoTilt, headTilt: pHeadTilt,
      footLTarget: footL, footRTarget: footR, armLTarget: armL, armRTarget: armR,
      eyeLookX: pEyeX, eyeLookY: pEyeY, blink: pBlink, browType: pBrow, mouthType: pMouth,
      eyeScale: pEyeScale, sweatDrops: pSweat, spinAngle: pSpin
    },
    checkbox: {
      docked: cbDocked,
      x: cbX, y: cbY, size: 62, legsOut: cbLegs, walkPhase: cbPhase, facing: cbFacing,
      squashX: cbSqX, squashY: cbSqY, springCompress: cbSpring, checked: cbChecked,
      eyeLookX: -cbFacing * 0.5
    },
    robo: {
      visible: rVisible,
      x: rX, groundY: GROUND_Y, walkPhase: rWalkPhase, walking: rWalking,
      facing: 1, armReach: rArmReach, headTilt: rHeadTilt, eyeMode: rEyeMode,
      blink: naturalBlink, ledMode: rLed, antennaLag: rAntLag, bobY: rBob
    },
    gate: {
      x: GATE_X, groundY: GROUND_Y, dropOffset: gateDrop, openLift: gateOpen,
      status: gateStatus, showDockedCheckbox: cbDocked, checkboxChecked: cbChecked
    },
    fileHitTime: t >= 14.55 ? 14.55 : -1
  };
}

export function renderFrame(ctx, t) {
  const st = computeTimeline(t);

  // 1) Parallax Sky & City Backdrop (Screen Space + Parallax Scroll)
  drawDesktopSkyAndParallax(ctx, st.camX, WIDTH, HEIGHT, t, st.gateMood);

  // 2) World Camera Transform
  ctx.save();
  ctx.translate(WIDTH / 2, HEIGHT * 0.56);
  ctx.scale(st.zoom, st.zoom);
  ctx.translate(-st.camX, -st.camY);

  // Desktop street grid + Chase obstacles
  drawWorldFloor(ctx, GROUND_Y, st.camX);
  drawStreetProps(ctx, GROUND_Y, st.fileHitTime, t);

  // Gate + Ground Shadows
  drawCaptchaGate(ctx, st.gate);
  drawGroundShadow(ctx, st.pixel.x, GROUND_Y, Math.max(0, GROUND_Y - 118 - st.pixel.y), 54);
  if (st.robo.visible) {
    drawGroundShadow(ctx, st.robo.x, GROUND_Y, 0, 62);
  }
  if (!st.checkbox.docked && st.checkbox.squashX > 0.03) {
    drawGroundShadow(ctx, st.checkbox.x, GROUND_Y, Math.max(0, GROUND_Y - 56 - st.checkbox.y), 36);
  }

  // Characters layered cleanly
  if (st.robo.visible) {
    drawRobo(ctx, st.robo);
  }
  if (!st.checkbox.docked && st.checkbox.squashX > 0.03) {
    drawLeggedCheckbox(ctx, st.checkbox);
  }
  drawPixel(ctx, st.pixel);

  // World-space dust, sparks & impact starbursts
  VFX.drawWorldSpace(ctx, t, GROUND_Y);

  ctx.restore();

  // 3) Screen-space Speed Lines during high-velocity sprint/launch
  drawSpeedLines(ctx, WIDTH, HEIGHT, t, st.speedIntensity);

  // 4) Minimal Mobile-Safe Opening Hook Pill (0.0s..2.6s) — zero logo, zero clutter!
  if (t < 2.65) {
    const fadeOut = 1 - ramp(t, 2.2, 2.65);
    ctx.save();
    ctx.globalAlpha = fadeOut;
    ctx.beginPath();
    ctx.roundRect(WIDTH / 2 - 295, 165, 590, 74, 37);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FF7A1A';
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 36px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CAN HE PASS THE TEST?', WIDTH / 2, 203);
    ctx.restore();
  }

  // 5) Final Teaser Drop-in ("NEXT: WRONG PASSWORD" + animated follow/bell cue)
  drawNextEpisodeTeaser(ctx, WIDTH, HEIGHT, t);

  // 6) Smooth ending transition polish (last 0.4s softens gently toward deep midnight replay tone)
  if (t > 27.6) {
    const fade = ramp(t, 27.6, 28.0) * 0.35;
    ctx.fillStyle = `rgba(7, 12, 30, ${fade})`;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }
}
