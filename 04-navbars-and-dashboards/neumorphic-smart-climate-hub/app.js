// Neumorphic Smart Climate Hub Interactivity
const fanSection = document.getElementById('fan-section');
const fanBlades = document.getElementById('fan-blades');
const fanSpeedText = document.getElementById('fan-speed-text');
const tempVal = document.getElementById('temp-val');
const tempStatus = document.getElementById('temp-status');

const modeEco = document.getElementById('mode-eco');
const modeCool = document.getElementById('mode-cool');
const modeAuto = document.getElementById('mode-auto');
const modes = [modeEco, modeCool, modeAuto];

let isTurbo = false;
let currentTemp = 24;

fanSection.addEventListener('click', () => {
  isTurbo = !isTurbo;
  if (isTurbo) {
    fanBlades.classList.add('fast');
    fanSpeedText.innerText = 'TURBINE // ULTRA 🌪️';
    currentTemp = 21;
  } else {
    fanBlades.classList.remove('fast');
    fanSpeedText.innerText = 'SPEED // LEVEL 2';
    currentTemp = 24;
  }
  tempVal.innerText = currentTemp;
});

modes.forEach(btn => {
  btn.addEventListener('click', () => {
    modes.forEach(b => b.classList.remove('active-mode'));
    btn.classList.add('active-mode');

    if (btn === modeEco) {
      tempStatus.innerText = 'ECO SAVING ACTIVE';
      currentTemp = 26;
    } else if (btn === modeCool) {
      tempStatus.innerText = 'COOLING ACTIVE';
      currentTemp = 21;
    } else {
      tempStatus.innerText = 'AI AUTO CLIMATE';
      currentTemp = 23;
    }
    tempVal.innerText = currentTemp;
  });
});
