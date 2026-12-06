const btn = document.getElementById('signin-btn');
const email = document.getElementById('email-input');
const pass = document.getElementById('pass-input');
const banner = document.getElementById('success-banner');

btn.addEventListener('click', (e) => {
  e.preventDefault();
  if (!email.value) {
    email.focus();
    return;
  }
  btn.innerText = 'Verifying...';
  setTimeout(() => {
    btn.innerText = 'Sign In';
    banner.style.display = 'block';
  }, 600);
});
