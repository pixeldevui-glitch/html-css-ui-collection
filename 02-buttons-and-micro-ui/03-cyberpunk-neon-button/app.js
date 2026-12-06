const btn = document.getElementById('cyber-btn');
const status = document.getElementById('status-text');

btn.addEventListener('click', () => {
  status.innerText = 'OVERDRIVE // 100% ONLINE';
  status.style.color = '#ec4899';
});
