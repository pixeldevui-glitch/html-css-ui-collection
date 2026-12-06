const outer = document.getElementById('sr-outer');
const btn = document.getElementById('sr-btn');
const spinner = document.getElementById('sr-spinner');
const text = document.getElementById('sr-text');

let busy = false;

btn.addEventListener('click', () => {
  if (busy) return;
  busy = true;
  outer.classList.remove('success');
  spinner.classList.add('on');
  text.textContent = 'Authenticating...';

  setTimeout(() => {
    spinner.classList.remove('on');
    outer.classList.add('success');
    text.textContent = '✅ Welcome Back, Dev!';
    busy = false;
  }, 1800);
});
