import assert from 'node:assert/strict';
function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}
assert.equal(rgbToHex(255, 107, 74), '#FF6B4A');
console.log('PASS: Palette hex quantizer test passed.');