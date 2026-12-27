import assert from 'node:assert/strict';
function formatCountdown(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60]
    .map((n) => String(n).padStart(2, '0')).join(':');
}
assert.equal(formatCountdown(5000), '00:00:05');
assert.equal(formatCountdown(0), '00:00:00');
console.log('PASS: Countdown formatter verified.');