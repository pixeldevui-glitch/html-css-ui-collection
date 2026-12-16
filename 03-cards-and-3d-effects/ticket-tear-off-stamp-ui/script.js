const perfRow = document.getElementById('perfRow');
const perfProgress = document.getElementById('perfProgress');
const tearHandle = document.getElementById('tearHandle');
const ticketStub = document.getElementById('ticketStub');
const stampSeal = document.getElementById('stampSeal');
const accessState = document.getElementById('accessState');
const qrSub = document.getElementById('qrSub');
const qrBox = document.getElementById('qrBox');

let dragging = false;
let torn = false;

function setTearProgress(pct) {
  const clamped = Math.max(0, Math.min(1, pct));
  const maxW = perfRow.clientWidth - 36;
  perfProgress.style.width = `${clamped * 100}%`;
  tearHandle.style.left = `${clamped * maxW}px`;

  if (!torn) {
    ticketStub.style.transform = `translateY(${clamped * 10}px) rotate(${clamped * 4}deg)`;
  }

  if (clamped >= 0.94 && !torn) {
    completeTear();
  }
}

function completeTear() {
  torn = true;
  dragging = false;
  perfProgress.style.width = '100%';
  tearHandle.style.opacity = '0';
  ticketStub.classList.add('detached');

  setTimeout(() => {
    stampSeal.classList.add('stamped');
    accessState.textContent = 'VERIFIED';
    accessState.style.color = '#4ade80';
    qrBox.style.borderColor = '#4ade80';
    qrSub.textContent = 'VIP Pass unlocked! Welcome to Stage X.';
    qrSub.style.color = '#4ade80';
  }, 380);
}

function resetTicket() {
  torn = false;
  dragging = false;
  tearHandle.style.opacity = '1';
  tearHandle.style.left = '0px';
  perfProgress.style.width = '0%';
  ticketStub.classList.remove('detached');
  ticketStub.style.transform = '';
  stampSeal.classList.remove('stamped');
  accessState.textContent = 'LOCKED';
  accessState.style.color = '#38bdf8';
  qrBox.style.borderColor = 'rgba(56, 189, 248, 0.45)';
  qrSub.textContent = 'Drag scissors or click "Auto Tear Pass" to validate';
  qrSub.style.color = '#94a3b8';
}

tearHandle.addEventListener('pointerdown', (e) => {
  if (torn) return;
  dragging = true;
  tearHandle.setPointerCapture(e.pointerId);
});

window.addEventListener('pointermove', (e) => {
  if (!dragging || torn) return;
  const rect = perfRow.getBoundingClientRect();
  setTearProgress((e.clientX - rect.left) / rect.width);
});

window.addEventListener('pointerup', () => {
  if (!dragging || torn) return;
  dragging = false;
  setTearProgress(0);
});

document.getElementById('autoTearBtn').addEventListener('click', () => {
  if (torn) resetTicket();
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min(1, (ts - start) / 700);
    setTearProgress(p);
    if (p < 1 && !torn) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});

document.getElementById('resetBtn').addEventListener('click', resetTicket);
