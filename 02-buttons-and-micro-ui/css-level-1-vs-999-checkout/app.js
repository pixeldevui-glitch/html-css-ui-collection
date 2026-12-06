const card = document.getElementById('holo-card');
const track = document.getElementById('swipe-track');
const knob = document.getElementById('swipe-knob');
const fill = document.getElementById('swipe-fill');
const lbl = document.getElementById('swipe-lbl');

card.addEventListener('mousemove', (e) => {
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = `rotateX(${(-y * 16).toFixed(1)}deg) rotateY(${(x * 18).toFixed(1)}deg)`;
});
card.addEventListener('mouseleave', () => { card.style.transform = ''; });

let dragging = false;
let paid = false;

knob.addEventListener('pointerdown', () => { if (!paid) dragging = true; });
window.addEventListener('pointermove', (e) => {
  if (!dragging || paid) return;
  const rect = track.getBoundingClientRect();
  const maxX = rect.width - 74;
  const x = Math.max(0, Math.min(maxX, e.clientX - rect.left - 35));
  knob.style.transform = `translateX(${x}px)`;
  fill.style.width = `${70 + x}px`;
  if (x >= maxX * 0.92) {
    paid = true;
    dragging = false;
    knob.style.transform = `translateX(${maxX}px)`;
    knob.textContent = '✓';
    lbl.textContent = '✅ PAID $99.00!';
    card.classList.add('paid');
  }
});
window.addEventListener('pointerup', () => {
  if (dragging && !paid) {
    dragging = false;
    knob.style.transform = 'translateX(0px)';
    fill.style.width = '70px';
  }
});
