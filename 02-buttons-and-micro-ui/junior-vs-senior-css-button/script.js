const srBtn = document.getElementById('srBtn');
const srIcon = document.getElementById('srIcon');
const srLabel = document.getElementById('srLabel');

srBtn.addEventListener('click', () => {
  const paid = srBtn.classList.toggle('paid');
  srIcon.textContent = paid ? '✓' : '⚡';
  srLabel.textContent = paid ? 'Paid $49!' : 'Pay Now';
});
