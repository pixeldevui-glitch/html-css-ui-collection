const inputs = document.querySelectorAll('.otp-box');
const badge = document.getElementById('verified-badge');

inputs.forEach((input, index) => {
  input.addEventListener('input', (e) => {
    if (e.target.value.length === 1) {
      input.classList.add('filled');
      if (index < inputs.length - 1) {
        inputs[index + 1].focus();
      } else {
        // All filled!
        setTimeout(() => {
          badge.style.display = 'block';
        }, 300);
      }
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !input.value && index > 0) {
      inputs[index - 1].focus();
    }
  });
});
