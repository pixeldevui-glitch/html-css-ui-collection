const btn = document.getElementById('dl-btn');
const fill = document.getElementById('morph-fill');
const txt = document.getElementById('morph-txt');
const pct = document.getElementById('pct-row');
const fSize = document.getElementById('f-size');

let busy = false;
btn.addEventListener('click', () => {
  if (busy) return;
  busy = true;
  btn.className = 'morph-wrap bar-mode';
  txt.textContent = '';
  let p = 0;
  const timer = setInterval(() => {
    p += 2;
    fill.style.width = p + '%';
    pct.textContent = `${p}% Downloading...`;
    if (p >= 100) {
      clearInterval(timer);
      btn.className = 'morph-wrap done-mode';
      fill.style.width = '0%';
      txt.textContent = '✅ Downloaded! (4.8 MB)';
      pct.textContent = '100% COMPLETE!';
      fSize.textContent = 'Saved to Downloads ⚡';
      busy = false;
    }
  }, 40);
});
