/**
 * PixelDev UI V2.0 — Reusable Articulated Character Rigs (Series A)
 * Supports PIXEL (orange articulated stickman), ROBO (ivory pocket robot),
 * and animated UI antagonist actors (Legged Checkbox).
 */

import { clamp, lerp, solveTwoBoneIK, drawOutlinedSegment, drawTwoBoneLimb } from './math.js';

/**
 * Generates foot targets from horizontal world trajectory so stance feet stay planted on the ground.
 * `stepDist` sets the physical stride distance per half-cycle (2 * stepDist per full 2*PI cycle).
 */
export function computeWorldLockedGait(worldX, groundY, strideLen, liftHeight, facing = 1, crouch = 0) {
  // Normalized step coordinate along floor
  const s = (worldX * facing) / strideLen;

  function legForPhase(offset) {
    const u = ((s + offset) % 2 + 2) % 2; // 0..2
    if (u < 1.0) {
      // STANCE: foot moves backward relative to body so world X stays locked on floor!
      const p = u; // 0..1
      const relX = lerp(0.5 * strideLen, -0.5 * strideLen, p) * facing;
      return {
        x: worldX + relX,
        y: groundY,
        planted: true,
        toePitch: (p - 0.5) * 0.25 * facing
      };
    } else {
      // SWING: foot lifts in asymmetric arc to next plant
      const p = u - 1.0; // 0..1
      const easeP = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const relX = lerp(-0.5 * strideLen, 0.5 * strideLen, easeP) * facing;
      const lift = Math.sin(p * Math.PI) * liftHeight;
      return {
        x: worldX + relX,
        y: groundY - lift + crouch * 0.1,
        planted: false,
        toePitch: Math.cos(p * Math.PI) * 0.45 * facing
      };
    }
  }

  return {
    leftFoot: legForPhase(0),
    rightFoot: legForPhase(1.0),
    bobY: -Math.abs(Math.sin(s * Math.PI)) * (liftHeight * 0.22)
  };
}

/**
 * Draws a soft ground ellipse shadow anchored beneath a character.
 */
export function drawGroundShadow(ctx, x, groundY, heightAboveGround, baseRadius = 56) {
  const factor = clamp(1 - heightAboveGround / 420, 0.28, 1);
  ctx.save();
  ctx.fillStyle = `rgba(3, 8, 22, ${0.42 * factor})`;
  ctx.beginPath();
  ctx.ellipse(x, groundY + 4, baseRadius * factor, 13 * factor, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draws PIXEL — Articulated Orange Stickman Protagonist.
 * World units: standing height ~245px from ankle to head top.
 */
export function drawStickman(ctx, p) {
  const {
    x = 0,
    y = 0, // pelvis world center
    groundY = 1280,
    facing = 1, // +1 right, -1 left
    scaleX = 1,
    scaleY = 1,
    torsoTilt = 0.1, // rad (positive tilts right)
    headTilt = 0,
    armLTarget = null, // {x, y} in world coords
    armRTarget = null,
    footLTarget = null, // {x, y} in world coords
    footRTarget = null,
    eyeLookX = 0.4, // -1..1
    eyeLookY = 0,
    blink = 0, // 0=open, 1=closed
    browType = 'determined', // 'determined' | 'curious' | 'shock' | 'smug' | 'dazed'
    mouthType = 'grin', // 'grin' | 'pant' | 'gasp' | 'wavy' | 'smug' | 'shock'
    eyeScale = 1,
    highlightGlow = false,
    sweatDrops = 0,
    spinAngle = 0,
    palette = 'orange' // 'orange' (Pixel) | 'blue' (Byte)
  } = p;

  const isBlue = palette === 'blue';
  const orange = isBlue ? '#2D8CFF' : '#FF7A1A';
  const orangeDark = isBlue ? '#0284C7' : '#E25900';
  const orangeHi = isBlue ? '#7CD4FF' : '#FFB35C';
  const ink = '#0D1326';

  const pelvisY = y;
  const pelvisX = x;

  // Spine -> chest/shoulders -> neck -> head center
  const torsoLen = 78 * scaleY;
  const shoulderX = pelvisX + Math.sin(torsoTilt) * torsoLen;
  const shoulderY = pelvisY - Math.cos(torsoTilt) * torsoLen;

  const headX = shoulderX + Math.sin(torsoTilt + headTilt * 0.5) * 46 * scaleY;
  const headY = shoulderY - Math.cos(torsoTilt + headTilt * 0.5) * 46 * scaleY;

  // Default relaxed limbs if custom IK target omitted
  const defFootL = footLTarget || { x: pelvisX - 24 * facing, y: groundY };
  const defFootR = footRTarget || { x: pelvisX + 24 * facing, y: groundY };
  const defArmL = armLTarget || { x: shoulderX - 36 * facing, y: shoulderY + 62 };
  const defArmR = armRTarget || { x: shoulderX + 44 * facing, y: shoulderY + 56 };

  // Leg lengths + knee bend direction (when facing=0 deadpan front, bend knees symmetrically outward!)
  const thighLen = 58 * scaleY;
  const shinLen = 58 * scaleY;
  const legBendDirL = facing === 0 ? 1 : -facing;
  const legBendDirR = facing === 0 ? -1 : -facing;
  const armBendDirL = facing === 0 ? 1 : facing;
  const armBendDirR = facing === 0 ? -1 : facing;

  const ikLegL = solveTwoBoneIK(pelvisX - 6 * (facing || 1), pelvisY + 4, defFootL.x, defFootL.y, thighLen, shinLen, legBendDirL);
  const ikLegR = solveTwoBoneIK(pelvisX + 6 * (facing || 1), pelvisY + 4, defFootR.x, defFootR.y, thighLen, shinLen, legBendDirR);

  const upperArm = 46 * scaleY;
  const foreArm = 44 * scaleY;
  const ikArmL = solveTwoBoneIK(shoulderX - 7 * (facing || 1), shoulderY + 4, defArmL.x, defArmL.y, upperArm, foreArm, armBendDirL);
  const ikArmR = solveTwoBoneIK(shoulderX + 7 * (facing || 1), shoulderY + 4, defArmR.x, defArmR.y, upperArm, foreArm, armBendDirR);

  ctx.save();
  if (spinAngle !== 0) {
    ctx.translate(pelvisX, pelvisY - 30);
    ctx.rotate(spinAngle);
    ctx.translate(-pelvisX, -(pelvisY - 30));
  }

  if (highlightGlow) {
    ctx.shadowColor = 'rgba(255, 122, 26, 0.5)';
    ctx.shadowBlur = 24;
  }

  const fDir = facing === 0 ? 1 : facing;
  // 1) Back leg & Back arm (slightly deeper orange for crisp depth separation!)
  drawTwoBoneLimb(ctx, pelvisX - 6 * fDir, pelvisY + 4, ikLegL.midX, ikLegL.midY, ikLegL.endX, ikLegL.endY, 17 * scaleX, 14 * scaleX, orangeDark, ink, 5.5);
  drawFootShoe(ctx, ikLegL.endX, ikLegL.endY, facing === 0 ? -1 : facing, orangeDark, ink, scaleX);

  drawTwoBoneLimb(ctx, shoulderX - 7 * fDir, shoulderY + 4, ikArmL.midX, ikArmL.midY, ikArmL.endX, ikArmL.endY, 14 * scaleX, 12 * scaleX, orangeDark, ink, 5);
  drawHand(ctx, ikArmL.endX, ikArmL.endY, 11 * scaleX, orangeDark, ink);

  // 2) Torso spine
  drawOutlinedSegment(ctx, pelvisX, pelvisY, shoulderX, shoulderY, 22 * scaleX, orange, ink, 6);

  // 3) Front leg & Front arm
  drawTwoBoneLimb(ctx, pelvisX + 6 * fDir, pelvisY + 4, ikLegR.midX, ikLegR.midY, ikLegR.endX, ikLegR.endY, 18 * scaleX, 14 * scaleX, orange, ink, 5.5);
  drawFootShoe(ctx, ikLegR.endX, ikLegR.endY, facing === 0 ? 1 : facing, orange, ink, scaleX);

  // 4) Head with expressive acting rig
  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(torsoTilt * 0.45 + headTilt);
  ctx.scale(scaleX, scaleY);

  const headR = 45;
  // Head outline + warm gradient fill
  ctx.beginPath();
  ctx.arc(0, 0, headR, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(-12, -16, 6, 0, 0, headR);
  grad.addColorStop(0, orangeHi);
  grad.addColorStop(0.55, orange);
  grad.addColorStop(1, orangeDark);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // Face direction offset (3/4 turn toward facing or deadpan front camera turn!)
  // When facing === 0 (front camera turn!), faceShift = 0.
  const faceShiftX = facing * 10;

  // Eyes (two bold cartoon eyes with white sclera + tracking iris)
  const eyeSpacing = 15;
  const eyeY = -5;
  const eyeRx = 9.5 * eyeScale;
  const eyeRy = 13.5 * eyeScale * (1 - blink * 0.88);

  for (const side of [-1, 1]) {
    const ex = faceShiftX + side * eyeSpacing;
    ctx.beginPath();
    ctx.ellipse(ex, eyeY, eyeRx, Math.max(2, eyeRy), 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = ink;
    ctx.stroke();

    if (blink < 0.72) {
      const px = ex + clamp(eyeLookX, -1, 1) * 3.8;
      const py = eyeY + clamp(eyeLookY, -1, 1) * 4.5;
      ctx.beginPath();
      ctx.arc(px, py, 4.6 * Math.min(eyeScale, 1.15), 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();

      // Crisp eye specular highlight
      ctx.beginPath();
      ctx.arc(px - 1.5, py - 1.8, 1.7, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    }

    // Dynamic Eyebrows
    ctx.beginPath();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    const by = eyeY - eyeRy - 6;
    if (browType === 'determined') {
      ctx.moveTo(ex - 9, by - side * 3 * (facing || 1));
      ctx.lineTo(ex + 9, by + side * 4 * (facing || 1));
    } else if (browType === 'shock') {
      ctx.arc(ex, by - 2, 9, Math.PI * 1.12, Math.PI * 1.88);
    } else if (browType === 'curious') {
      const lift = side === 1 ? -5 : 1;
      ctx.moveTo(ex - 8, by + lift);
      ctx.lineTo(ex + 8, by + lift - side * 3);
    } else if (browType === 'dazed') {
      ctx.moveTo(ex - 8, by + side * 3);
      ctx.lineTo(ex + 8, by - side * 3);
    } else {
      // smug
      ctx.moveTo(ex - 8, by + 1);
      ctx.quadraticCurveTo(ex, by - 5, ex + 8, by + 1);
    }
    ctx.stroke();
  }

  // Expressive Mouth Rig
  const my = 18;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (mouthType === 'grin') {
    ctx.arc(faceShiftX + facing * 2, my - 4, 13, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (mouthType === 'smug') {
    ctx.moveTo(faceShiftX - 10, my);
    ctx.quadraticCurveTo(faceShiftX + 2, my + 8, faceShiftX + 14, my - 4);
    ctx.stroke();
  } else if (mouthType === 'pant') {
    ctx.ellipse(faceShiftX + facing * 2, my + 2, 11, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#7F1D1D';
    ctx.fill();
    ctx.stroke();
  } else if (mouthType === 'gasp' || mouthType === 'shock') {
    const h = mouthType === 'shock' ? 16 : 11;
    ctx.ellipse(faceShiftX, my + 3, 10, h, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#450A0A';
    ctx.fill();
    ctx.stroke();
  } else if (mouthType === 'wavy') {
    ctx.moveTo(faceShiftX - 12, my + 2);
    ctx.bezierCurveTo(faceShiftX - 4, my - 5, faceShiftX + 4, my + 9, faceShiftX + 12, my + 1);
    ctx.stroke();
  } else {
    ctx.moveTo(faceShiftX - 10, my + 2);
    ctx.lineTo(faceShiftX + 10, my + 2);
    ctx.stroke();
  }

  // Optional panic sweat droplets
  if (sweatDrops > 0) {
    ctx.fillStyle = '#38BDF8';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.5;
    for (let s = 0; s < sweatDrops; s++) {
      const sx = -headR - 8 - s * 14;
      const sy = -18 + s * 16;
      ctx.beginPath();
      ctx.moveTo(sx, sy - 9);
      ctx.quadraticCurveTo(sx + 7, sy + 2, sx, sy + 7);
      ctx.quadraticCurveTo(sx - 7, sy + 2, sx, sy - 9);
      ctx.fill();
      ctx.stroke();
    }
  }

  ctx.restore();

  // 5) Front arm on top of torso/head depth
  drawTwoBoneLimb(ctx, shoulderX + 7 * fDir, shoulderY + 4, ikArmR.midX, ikArmR.midY, ikArmR.endX, ikArmR.endY, 15 * scaleX, 13 * scaleX, orange, ink, 5.2);
  drawHand(ctx, ikArmR.endX, ikArmR.endY, 11.5 * scaleX, orange, ink);

  ctx.restore();
}

function drawFootShoe(ctx, x, y, facing, color, ink, scaleX = 1) {
  ctx.save();
  ctx.translate(x, y);
  const dir = facing === 0 ? 1 : facing;
  ctx.beginPath();
  ctx.ellipse(dir * 9 * scaleX, -4, 17 * scaleX, 9.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = ink;
  ctx.stroke();
  ctx.restore();
}

function drawHand(ctx, x, y, r, color, ink) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = ink;
  ctx.stroke();
}

/**
 * Draws ROBO — Ivory Pocket Robot (continuous with Year-01 V1 design & V2 Character Bible).
 */
export function drawRobo(ctx, r) {
  const {
    x = 0,
    groundY = 1280,
    walkPhase = 0, // 0 when standing still
    walking = false,
    facing = 1,
    armReach = 0, // 0..1 extends right arm forward gently to tap checkbox
    headTilt = 0, // rad for "?" curiosity tilt
    eyeMode = 'normal', // 'normal' | 'confused' | 'happy'
    blink = 0,
    ledMode = 'idle', // 'idle' | 'granted'
    antennaLag = 0,
    bobY = 0
  } = r;

  const ink = '#142039';
  const ivory = '#FFF5E2';
  const trim = '#B7C6DA';
  const visor = '#16213A';
  const mint = '#66FFE1';
  const earOrange = '#FF663C';
  const gold = '#FFBF35';

  const bodyY = groundY - 122 + bobY;

  ctx.save();

  // Articulated short robot legs (world-planted when standing, crisp alternating step when walking)
  const stride = walking ? 24 : 0;
  for (const side of [-1, 1]) {
    const ph = walkPhase + (side === 1 ? Math.PI : 0);
    const fx = x + side * 22 + Math.sin(ph) * stride;
    const fy = groundY - (walking ? Math.max(0, -Math.cos(ph)) * 18 : 0);
    drawOutlinedSegment(ctx, x + side * 20, bodyY + 62, fx, fy - 8, 18, trim, ink, 4.5);
    ctx.beginPath();
    ctx.roundRect(fx - 16, fy - 14, 34, 16, 8);
    ctx.fillStyle = trim;
    ctx.fill();
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = ink;
    ctx.stroke();
  }

  // Left arm (relaxed)
  drawOutlinedSegment(ctx, x - 56, bodyY + 26, x - 74, bodyY + 64, 16, trim, ink, 4.5);
  drawHand(ctx, x - 74, bodyY + 66, 12, ivory, ink);

  // Rounded Ivory Chassis Body
  ctx.beginPath();
  ctx.roundRect(x - 56, bodyY - 4, 112, 82, 30);
  ctx.fillStyle = trim;
  ctx.fill();
  ctx.lineWidth = 5.5;
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(x - 49, bodyY + 4, 98, 62, 22);
  ctx.fillStyle = ivory;
  ctx.fill();

  // Chest 3-LED panel
  ctx.beginPath();
  ctx.roundRect(x - 30, bodyY + 34, 60, 20, 10);
  ctx.fillStyle = ink;
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x - 16 + i * 16, bodyY + 44, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = ledMode === 'granted' ? '#2AC89C' : '#38BDF8';
    ctx.fill();
  }

  // Head assembly (tilts curiously when evaluating Checkbox!)
  ctx.save();
  ctx.translate(x, bodyY - 48);
  ctx.rotate(headTilt);

  // Spring antenna + yellow ball
  const antTipX = clamp(antennaLag, -26, 26);
  ctx.beginPath();
  ctx.moveTo(0, -46);
  ctx.quadraticCurveTo(antTipX * 0.4, -70, antTipX, -94);
  ctx.lineWidth = 7;
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(antTipX, -98, 16, 0, Math.PI * 2);
  ctx.fillStyle = gold;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(antTipX - 4, -102, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = ivory;
  ctx.fill();

  // Orange Ear Pads
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.roundRect(side * 96 - 18, -32, 36, 60, 16);
    ctx.fillStyle = earOrange;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = ink;
    ctx.stroke();
  }

  // Outer Ivory Head Helmet
  ctx.beginPath();
  ctx.roundRect(-94, -58, 188, 114, 44);
  ctx.fillStyle = ivory;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // Dark Curved Visor
  ctx.beginPath();
  ctx.roundRect(-78, -42, 156, 82, 30);
  ctx.fillStyle = visor;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#415574';
  ctx.stroke();

  // Visor Reflection sheen
  ctx.beginPath();
  ctx.moveTo(-62, -26);
  ctx.lineTo(-34, -26);
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.stroke();

  // Glowing Mint Eyes
  for (const side of [-1, 1]) {
    const ex = side * 32 + facing * 5;
    ctx.strokeStyle = mint;
    ctx.fillStyle = mint;
    if (eyeMode === 'happy') {
      ctx.beginPath();
      ctx.lineWidth = 7.5;
      ctx.arc(ex, -2, 15, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    } else if (eyeMode === 'confused') {
      const rx = side === -1 ? 10 : 14;
      const ry = (side === -1 ? 13 : 21) * (1 - blink * 0.85);
      ctx.beginPath();
      ctx.ellipse(ex, -4 + (side === -1 ? 3 : -2), rx, Math.max(2, ry), 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(ex, -4, 12, Math.max(2, 21 * (1 - blink * 0.9)), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // Warm blush dots
    ctx.fillStyle = 'rgba(252, 129, 119, 0.65)';
    ctx.beginPath();
    ctx.ellipse(side * 54 + facing * 3, 18, 8, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mint cute mouth
  ctx.beginPath();
  ctx.strokeStyle = mint;
  ctx.lineWidth = 4.5;
  if (eyeMode === 'confused') {
    ctx.arc(facing * 3, 22, 6, 0, Math.PI * 2);
  } else {
    ctx.arc(facing * 3, 13, 12, 0.18 * Math.PI, 0.82 * Math.PI);
  }
  ctx.stroke();

  ctx.restore();

  // Right arm (articulated reach to tap the checkbox gently!)
  const reachX = x + 58 + armReach * 58 * facing;
  const reachY = bodyY + 52 - armReach * 42;
  const ikArm = solveTwoBoneIK(x + 48 * facing, bodyY + 18, reachX, reachY, 36, 36, -facing);
  drawTwoBoneLimb(ctx, x + 48 * facing, bodyY + 18, ikArm.midX, ikArm.midY, ikArm.endX, ikArm.endY, 16, 14, trim, ink, 4.5);
  drawHand(ctx, ikArm.endX, ikArm.endY, 13, ivory, ink);

  ctx.restore();
}

/**
 * Draws the cheeky Living Checkbox Actor (folds legs in/out, squashes like a spring, runs away).
 */
export function drawLeggedCheckbox(ctx, c) {
  const {
    x = 0,
    y = 0, // center Y
    size = 64,
    legsOut = 0, // 0..1
    walkPhase = 0,
    facing = 1,
    squashX = 1,
    squashY = 1,
    springCompress = 0, // 0..1 draws coiled spring underneath when compressed!
    checked = 0, // 0..1 animated emerald checkmark
    eyeLookX = 0,
    cheekyEyes = true
  } = c;

  const ink = '#0D1326';
  ctx.save();
  ctx.translate(x, y);

  // Draw metallic spring coil underneath if compressed or popping
  if (springCompress > 0.02) {
    ctx.save();
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    const h = size * 0.52 * (1 - springCompress * 0.65);
    ctx.beginPath();
    ctx.moveTo(-18, size * 0.35);
    ctx.lineTo(18, size * 0.35 + h * 0.25);
    ctx.lineTo(-18, size * 0.35 + h * 0.5);
    ctx.lineTo(18, size * 0.35 + h * 0.75);
    ctx.lineTo(0, size * 0.35 + h);
    ctx.stroke();
    ctx.restore();
  }

  // Tiny articulated legs extending from bottom!
  if (legsOut > 0.05) {
    const legScale = legsOut;
    for (const side of [-1, 1]) {
      const ph = walkPhase + (side === 1 ? Math.PI : 0);
      const footX = side * 12 + Math.sin(ph) * 26 * legScale;
      const footY = size * 0.5 * squashY + 34 * legScale - Math.max(0, Math.cos(ph)) * 18 * legScale;
      const ik = solveTwoBoneIK(side * 12, size * 0.42 * squashY, footX, footY, 20 * legScale, 20 * legScale, -facing);
      drawTwoBoneLimb(ctx, side * 12, size * 0.42 * squashY, ik.midX, ik.midY, ik.endX, ik.endY, 8, 7, '#64748B', ink, 3.5);
      // Tiny sneakers
      ctx.beginPath();
      ctx.ellipse(ik.endX + facing * 5, ik.endY, 10, 5.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#38BDF8';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = ink;
      ctx.stroke();
    }
  }

  // Main squashed/stretched checkbox square
  ctx.scale(squashX, squashY);
  const half = size / 2;
  ctx.beginPath();
  ctx.roundRect(-half, -half, size, size, 14);
  ctx.fillStyle = checked > 0.5 ? '#10B981' : '#F8FAFC';
  ctx.fill();
  ctx.lineWidth = 5.5;
  ctx.strokeStyle = checked > 0.5 ? '#065F46' : '#334155';
  ctx.stroke();

  if (checked > 0.05) {
    // Smooth emerald green animated checkmark
    ctx.beginPath();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 8.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(-16, 2);
    if (checked < 0.45) {
      const p = checked / 0.45;
      ctx.lineTo(lerp(-16, -4, p), lerp(2, 14, p));
    } else {
      const p = (checked - 0.45) / 0.55;
      ctx.lineTo(-4, 14);
      ctx.lineTo(lerp(-4, 18, p), lerp(14, -13, p));
    }
    ctx.stroke();
  } else if (cheekyEyes && legsOut > 0.1) {
    // Cheeky peeking eyes when running away!
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(side * 12, -4, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(side * 12 + eyeLookX * 2.5 - 1.5, -5.5, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    }
    // Mischievous smirk
    ctx.beginPath();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.2;
    ctx.arc(0, 8, 9, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawPixel(ctx, p) {
  return drawStickman(ctx, { ...p, palette: 'orange' });
}

export function drawByte(ctx, p) {
  return drawStickman(ctx, { ...p, palette: 'blue' });
}

/**
 * Draws BUG — Small purple mischievous digital creature (Series A Character Bible).
 */
export function drawBug(ctx, b) {
  const {
    x = 0,
    y = 1245,
    facing = 1,
    walkPhase = 0,
    hop = 0,
    jitter = 0,
    carryingText = null,
    squashed = 0
  } = b;

  const ink = '#0D1326';
  const purple = '#8B5CF6';
  const purpleHi = '#C084FC';
  const neonPink = '#F472B6';

  ctx.save();
  ctx.translate(x + Math.sin(jitter * 45) * 3, y - hop);
  ctx.scale(1 + squashed * 0.4, 1 - squashed * 0.45);

  // 4 scuttle legs (animated out of phase)
  for (let i = 0; i < 4; i++) {
    const side = i < 2 ? -1 : 1;
    const ph = walkPhase + i * 1.4;
    const hipX = side * (14 + (i % 2) * 10);
    const footX = hipX + side * 16 + Math.sin(ph) * 10;
    const footY = 26 - Math.max(0, Math.cos(ph)) * 12;
    drawTwoBoneLimb(ctx, hipX, 8, hipX + side * 10, 4, footX, footY, 6, 5, '#6D28D9', ink, 3);
  }

  // Segmented ovoid purple shell
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 24, 0, 0, Math.PI * 2);
  ctx.fillStyle = purple;
  ctx.fill();
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(-6, -8, 16, 8, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = purpleHi;
  ctx.fill();

  // Twitching antennae
  for (const side of [-1, 1]) {
    const sway = Math.sin(jitter * 14 + side) * 6;
    ctx.beginPath();
    ctx.moveTo(side * 10, -20);
    ctx.quadraticCurveTo(side * 18 + sway, -38, side * 24 + sway, -44);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(side * 24 + sway, -46, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = neonPink;
    ctx.fill();
    ctx.stroke();
  }

  // Mischievous glowing yellow eyes + fang grin
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(facing * 6 + side * 11, -3, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ink;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(facing * 8 + side * 11, -3, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = ink;
    ctx.fill();
  }
  ctx.beginPath();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3;
  ctx.arc(facing * 4, 7, 10, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();

  if (carryingText) {
    ctx.fillStyle = '#EF4444';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-28, -76, 56, 30, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 18px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(carryingText, 0, -60);
  }

  ctx.restore();
}

/**
 * Draws CURSOR — Giant Vector Pointer Actor that grabs, pushes, and interacts with UI worlds.
 */
export function drawCursor(ctx, c) {
  const {
    x = 0,
    y = 0,
    angle = -0.35,
    scale = 1,
    clicking = 0, // 0..1 triggers cyan click ripple + slight press scale
    grabbing = false
  } = c;

  ctx.save();
  ctx.translate(x, y);

  if (clicking > 0.05) {
    ctx.beginPath();
    ctx.arc(0, 0, 18 + clicking * 48, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(56, 189, 248, ${1 - clicking})`;
    ctx.lineWidth = 5;
    ctx.stroke();
  }

  const press = 1 - clicking * 0.14;
  ctx.scale(scale * press, scale * press);
  ctx.rotate(angle);

  ctx.beginPath();
  if (grabbing) {
    // Stylized closed-clamp cursor claw/hand badge
    ctx.roundRect(-22, -16, 48, 52, 14);
  } else {
    // Classic crisp diagonal pointer silhouette
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 86);
    ctx.lineTo(24, 64);
    ctx.lineTo(42, 98);
    ctx.lineTo(56, 90);
    ctx.lineTo(38, 56);
    ctx.lineTo(68, 56);
    ctx.closePath();
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#0D1326';
  ctx.stroke();

  ctx.restore();
}
