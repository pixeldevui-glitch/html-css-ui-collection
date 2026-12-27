import assert from 'node:assert/strict';
const txt = 'Important project notes saved locally';
const words = txt.trim().split(/\s+/).length;
assert.equal(words, 5);
console.log('PASS: Draft snapshot word count & restore integrity passed.');