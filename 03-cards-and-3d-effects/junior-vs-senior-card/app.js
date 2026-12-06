const card = document.getElementById('sr-card');
const btn = document.getElementById('sr-btn');
const statNum = document.getElementById('stat-num');

card.addEventListener('mousemove', (e) => {
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = `rotateX(${(-y * 16).toFixed(1)}deg) rotateY(${(x * 18).toFixed(1)}deg)`;
});

card.addEventListener('mouseleave', () => {
  card.style.transform = 'rotateX(0deg) rotateY(0deg)';
});

btn.addEventListener('click', () => {
  const followed = card.classList.toggle('followed');
  btn.classList.toggle('done', followed);
  btn.textContent = followed ? '✅ Following!' : '+ Follow';
  statNum.textContent = followed ? '10.5K' : '10.4K';
});
