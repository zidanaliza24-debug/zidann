document.addEventListener('DOMContentLoaded', () => {
  const steps = Array.from(document.querySelectorAll('.step'));
  const progressItems = Array.from(document.querySelectorAll('.progressbar li'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const form = document.getElementById('regForm');
  let current = 0;

  function showStep(n) {
    steps.forEach((step, i) => {
      step.classList.toggle('active', i === n);
      if (progressItems[i]) {
        progressItems[i].classList.toggle('active', i <= n);
      }
    });
    prevBtn.style.display = n === 0 ? 'none' : 'inline-block';
    nextBtn.style.display = n === steps.length - 1 ? 'none' : 'inline-block';
    submitBtn.style.display = n === steps.length - 1 ? 'inline-block' : 'none';
  }

  function isCurrentStepValid() {
    const activeStep = steps[current];
    if (!activeStep) return true; // safety
    const inputs = activeStep.querySelectorAll('input, select, textarea');
    for (const input of inputs) {
      // gunakan checkValidity/reportValidity untuk pesan bawaan browser
      if (!input.checkValidity()) {
        input.reportValidity();
        return false;
      }
    }
    return true;
  }

  nextBtn.addEventListener('click', () => {
    try {
      if (!isCurrentStepValid()) return;
      current++;
      if (current >= steps.length) current = steps.length - 1;
      if (current === steps.length - 1) fillPreview();
      showStep(current);
    } catch (err) {
      console.error('Error saat klik Next:', err);
      alert('Terjadi error di JavaScript. Buka console (F12) untuk detail.');
    }
  });

  prevBtn.addEventListener('click', () => {
    current = Math.max(0, current - 1);
    showStep(current);
  });

  function fillPreview() {
    const formData = new FormData(form);
    let html = '';
    for (const [key, value] of formData.entries()) {
      if (value && typeof value === 'object' && 'name' in value) {
        html += `<p><b>${escapeHtml(key)}</b>: ${escapeHtml(value.name)}</p>`;
      } else {
        html += `<p><b>${escapeHtml(key)}</b>: ${escapeHtml(String(value))}</p>`;
      }
    }
    const previewEl = document.getElementById('preview');
    if (previewEl) previewEl.innerHTML = html;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m =>
      ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[m])
    );
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isCurrentStepValid()) return;
    // di sini bisa kirim via fetch / AJAX. Untuk sekarang kita log datanya:
    console.log('Form siap dikirim:');
    for (const [k, v] of new FormData(form).entries()) {
      if (v && typeof v === 'object' && 'name' in v) {
        console.log(k, v.name);
      } else {
        console.log(k, v);
      }
    }
    alert('Form valid — cek console untuk detail (F12).');
  });

  // inisialisasi tampilan
  showStep(current);
});
