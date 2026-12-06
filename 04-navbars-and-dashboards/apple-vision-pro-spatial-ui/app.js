// Apple Vision Pro Spatial UI 3D Gyro/Tilt Simulation
const card = document.getElementById('spatial-card');
const beam = document.getElementById('light-beam');
const depthVal = document.getElementById('depth-val');
const tiltVal = document.getElementById('tilt-val');
const actionToggle = document.getElementById('spatial-action');
const spatialSwitch = document.getElementById('spatial-switch');

let isImmersionOn = false;

document.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const cardCenterX = rect.left + rect.width / 2;
  const cardCenterY = rect.top + rect.height / 2;

  const dx = (e.clientX - cardCenterX) / (window.innerWidth / 2);
  const dy = (e.clientY - cardCenterY) / (window.innerHeight / 2);

  const rotateY = (dx * 18).toFixed(1);
  const rotateX = (-dy * 18).toFixed(1);

  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  // Dynamic light beam tracking
  const beamX = e.clientX - rect.left;
  const beamY = e.clientY - rect.top;
  beam.style.left = `${beamX}px`;
  beam.style.top = `${beamY}px`;

  tiltVal.innerText = `${rotateY > 0 ? '+' : ''}${rotateY}°`;
  depthVal.innerText = `${(1.42 + Math.abs(dx * 0.4)).toFixed(2)}m`;
});

actionToggle.addEventListener('click', () => {
  isImmersionOn = !isImmersionOn;
  spatialSwitch.classList.toggle('on', isImmersionOn);
});
