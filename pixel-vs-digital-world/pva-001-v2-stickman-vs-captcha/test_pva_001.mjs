import assert from 'node:assert/strict';
import { solveTwoBoneIK, ramp, easeOutBounce } from './engine/math.js';
import { computeWorldLockedGait } from './engine/rig.js';
import { DURATION_SEC, WIDTH, HEIGHT } from './episode_pva_001_v2.js';

// 1) Verify exact target video geometry & duration
assert.equal(WIDTH, 1080);
assert.equal(HEIGHT, 1920);
assert.equal(DURATION_SEC, 28.0);

// 2) Verify 2-bone IK solver never produces NaN or penetrates floor reach limit
const ik = solveTwoBoneIK(500, 1100, 520, 1280, 58, 58, -1);
assert.ok(Number.isFinite(ik.midX) && Number.isFinite(ik.midY));
const d1 = Math.hypot(ik.midX - 500, ik.midY - 1100);
const d2 = Math.hypot(ik.endX - ik.midX, ik.endY - ik.midY);
assert.ok(Math.abs(d1 - 58) < 1e-6, `Upper segment mismatch: ${d1}`);
assert.ok(Math.abs(d2 - 58) < 1e-6, `Lower segment mismatch: ${d2}`);

// 3) Verify world-locked gait keeps stance foot planted on groundY (zero floor sliding)
const g1 = computeWorldLockedGait(120, 1280, 96, 52, 1);
assert.ok(g1.leftFoot.planted || g1.rightFoot.planted, 'At least one foot must plant during walk/run');
assert.equal(g1.leftFoot.planted ? g1.leftFoot.y : g1.rightFoot.y, 1280);

// 4) Verify deterministic easing bounds
assert.equal(ramp(1.5, 1.0, 2.0), 0.5);
assert.equal(easeOutBounce(0), 0);
assert.equal(easeOutBounce(1), 1);

console.log('PASS: Rig IK solver, world-locked gait, and deterministic timeline assertions passed.');
