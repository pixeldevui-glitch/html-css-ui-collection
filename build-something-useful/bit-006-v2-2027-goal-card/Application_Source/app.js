const c = document.getElementById('card');
const ctx = c.getContext('2d');
const inputs = ['g1', 'g2', 'g3'].map((id) => document.getElementById(id));

function drawCard() {
  const g = ctx.createLinearGradient(0, 0, 540, 540);
  g.addColorStop(0, '#0F172A'); g.addColorStop(1, '#1E1B4B');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 540, 540);
  ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 6; ctx.strokeRect(18, 18, 504, 504);
  ctx.fillStyle = '#FACC15'; ctx.font = '900 30px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('HAPPY NEW YEAR 2027!', 270, 90);
  ctx.textAlign = 'left'; ctx.fillStyle = '#F8FAFC'; ctx.font = '700 22px sans-serif';
  inputs.forEach((inp, i) => {
    ctx.fillStyle = '#38BDF8'; ctx.fillText('✓', 64, 195 + i * 95);
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(inp.value, 102, 195 + i * 95);
  });
}

inputs.forEach((inp) => inp.addEventListener('input', drawCard));
document.getElementById('dl').addEventListener('click', () => {
  const a = document.createElement('a'); a.download = '2027-goals.png'; a.href = c.toDataURL(); a.click();
});
drawCard();