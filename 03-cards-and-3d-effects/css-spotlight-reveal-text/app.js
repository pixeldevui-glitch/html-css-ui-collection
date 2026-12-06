const arena = document.getElementById('arena');
const lit = document.getElementById('lit');
const ring = document.getElementById('ring');
const btn = document.getElementById('glitch-btn');

arena.addEventListener('mousemove', (e) => {
  const r = arena.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  lit.style.clipPath = `circle(95px at ${x}px ${y}px)`;
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
});

btn.addEventListener('click', () => {
  const active = arena.classList.toggle('glitch');
  ring.style.opacity = active ? '0' : '1';
  btn.textContent = active ? '🔦 Back to Spotlight Mode' : '⚡ Toggle RGB Cyber Glitch';
});
