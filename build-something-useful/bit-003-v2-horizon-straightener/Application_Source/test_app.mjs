import assert from 'node:assert/strict';
function computeCropScale(w, h, rad) {
  const a = Math.abs(rad);
  return Math.max((w * Math.cos(a) + h * Math.sin(a)) / w, (w * Math.sin(a) + h * Math.cos(a)) / h);
}
const sc = computeCropScale(480, 320, (8.5 * Math.PI) / 180);
assert.ok(sc > 1.1 && sc < 1.3);
console.log('PASS: Inscribed rotation crop factor =', sc.toFixed(4));