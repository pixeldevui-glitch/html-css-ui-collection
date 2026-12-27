/**
 * PixelDev UI V2.0 — Deterministic Math, Easing & 2-Bone Analytical IK Solver
 * All animation timing and physics rely on pure deterministic functions of time `t`.
 */

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => (b === a ? 0 : clamp((v - a) / (b - a), 0, 1));
export const ramp = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

export const easeInOut = (u) => {
  const x = clamp(u, 0, 1);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
};

export const easeOutCubic = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 3);
export const easeInCubic = (u) => Math.pow(clamp(u, 0, 1), 3);

export const easeOutBack = (u, s = 1.70158) => {
  const x = clamp(u, 0, 1) - 1;
  return 1 + (s + 1) * x * x * x + s * x * x;
};

export const easeOutBounce = (u) => {
  let x = clamp(u, 0, 1);
  const n1 = 7.5625;
  const d1 = 2.75;
  if (x < 1 / d1) return n1 * x * x;
  if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + 0.75;
  if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + 0.9375;
  return n1 * (x -= 2.625 / d1) * x + 0.984375;
};

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Analytical 2-bone Inverse Kinematics solver in 2D.
 * bendDir = +1 bends clockwise relative to root->target vector (e.g., right-facing knee forward),
 * bendDir = -1 bends counter-clockwise (e.g., elbow backward or left-facing knee forward).
 */
export function solveTwoBoneIK(rx, ry, tx, ty, l1, l2, bendDir = 1) {
  const dx = tx - rx;
  const dy = ty - ry;
  const rawDist = Math.hypot(dx, dy) || 0.0001;
  const maxReach = (l1 + l2) * 0.996;
  const minReach = Math.abs(l1 - l2) + 0.5;
  const dist = clamp(rawDist, minReach, maxReach);

  const ux = dx / rawDist;
  const uy = dy / rawDist;
  const clampedEndX = rx + ux * dist;
  const clampedEndY = ry + uy * dist;

  const cosAlpha = clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1);
  const baseAngle = Math.atan2(uy, ux);
  const alpha = Math.acos(cosAlpha);
  const jointAngle = baseAngle + bendDir * alpha;

  const midX = rx + Math.cos(jointAngle) * l1;
  const midY = ry + Math.sin(jointAngle) * l1;

  return {
    midX,
    midY,
    endX: clampedEndX,
    endY: clampedEndY
  };
}

/**
 * Draws an outlined rounded limb segment between two joints with optional width taper.
 */
export function drawOutlinedSegment(ctx, x0, y0, x1, y1, width, fillColor, outlineColor = '#0D1326', outlinePx = 6) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Dark silhouette outline
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = width + outlinePx * 2;
  ctx.stroke();

  // Core vibrant fill
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.strokeStyle = fillColor;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function drawTwoBoneLimb(ctx, rx, ry, midX, midY, ex, ey, upperW, lowerW, fillColor, outlineColor = '#0D1326', outlinePx = 5.5) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outline pass first so elbow/knee joint stays seamless
  ctx.beginPath();
  ctx.moveTo(rx, ry);
  ctx.lineTo(midX, midY);
  ctx.lineTo(ex, ey);
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = Math.max(upperW, lowerW) + outlinePx * 2;
  ctx.stroke();

  // Upper segment
  ctx.beginPath();
  ctx.moveTo(rx, ry);
  ctx.lineTo(midX, midY);
  ctx.strokeStyle = fillColor;
  ctx.lineWidth = upperW;
  ctx.stroke();

  // Lower segment
  ctx.beginPath();
  ctx.moveTo(midX, midY);
  ctx.lineTo(ex, ey);
  ctx.strokeStyle = fillColor;
  ctx.lineWidth = lowerW;
  ctx.stroke();
}
