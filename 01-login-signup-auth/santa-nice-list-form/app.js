const santa = document.getElementById('santa-head');
const pupilL = document.getElementById('pupil-l');
const pupilR = document.getElementById('pupil-r');
const nameInput = document.getElementById('name-input');
const wishInput = document.getElementById('wish-input');
const eyeBtn = document.getElementById('eye-btn');
const form = document.getElementById('np-card');
const niceBtn = document.getElementById('nice-btn');
const stageBadge = document.getElementById('stage-badge');

nameInput.addEventListener('focus', () => {
  santa.classList.remove('hide', 'peek', 'cheer');
  stageBadge.textContent = '🎅 SANTA WATCHES YOU TYPE!';
});

nameInput.addEventListener('input', (e) => {
  const shift = Math.min(5, Math.max(-5, (e.target.value.length - 6) * 0.8));
  pupilL.style.transform = `translate(${shift}px, 3px)`;
  pupilR.style.transform = `translate(${shift}px, 3px)`;
});

wishInput.addEventListener('focus', () => {
  santa.classList.add('hide');
  stageBadge.textContent = wishInput.type === 'text' ? '👀 SANTA IS PEEKING!' : '🙈 NO PEEKING AT SECRET WISH!';
});

wishInput.addEventListener('blur', () => {
  santa.classList.remove('hide', 'peek');
  pupilL.style.transform = 'translate(0, 0)';
  pupilR.style.transform = 'translate(0, 0)';
});

eyeBtn.addEventListener('click', () => {
  const isHidden = wishInput.type === 'password';
  wishInput.type = isHidden ? 'text' : 'password';
  santa.classList.add('hide');
  santa.classList.toggle('peek', isHidden);
  stageBadge.textContent = isHidden ? '👀 SANTA IS PEEKING!' : '🙈 NO PEEKING AT SECRET WISH!';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  santa.classList.remove('hide', 'peek');
  santa.classList.add('cheer');
  form.classList.add('verified');
  niceBtn.classList.add('done');
  niceBtn.textContent = '✅ VERIFIED: ON NICE LIST! 🎅';
  stageBadge.textContent = '🎉 NICE LIST CONFIRMED! WISH SAVED!';
});
