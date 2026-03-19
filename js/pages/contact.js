/* ============================================================
   PAGES/CONTACT.JS — form validation & mock submission
   ============================================================ */

(function () {
  'use strict';

  var form       = document.getElementById('contactForm');
  var successBox = document.getElementById('formSuccess');
  var submitBtn  = document.getElementById('submitBtn');

  if (!form) return;

  /* ── FIELD VALIDATION ── */
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(field, msg) {
    field.style.borderColor = 'rgba(239,68,68,0.6)';
    var err = field.parentElement.querySelector('.field-error');
    if (!err) {
      err = document.createElement('span');
      err.className = 'field-error';
      err.style.cssText = 'font-family:var(--font-m);font-size:0.62rem;color:#ef4444;letter-spacing:0.06em;margin-top:0.2rem;display:block;';
      field.parentElement.appendChild(err);
    }
    err.textContent = msg;
  }

  function clearError(field) {
    field.style.borderColor = '';
    var err = field.parentElement.querySelector('.field-error');
    if (err) err.remove();
  }

  // Live clearing on input
  form.querySelectorAll('input, textarea, select').forEach(function (el) {
    el.addEventListener('input', function () { clearError(el); });
  });

  /* ── SUBMIT ── */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var nameEl    = document.getElementById('name');
    var emailEl   = document.getElementById('email');
    var subjectEl = document.getElementById('subject');
    var messageEl = document.getElementById('message');
    var valid     = true;

    if (!nameEl.value.trim()) { setError(nameEl, 'Name is required.'); valid = false; }
    if (!emailEl.value.trim()) { setError(emailEl, 'Email is required.'); valid = false; }
    else if (!validateEmail(emailEl.value.trim())) { setError(emailEl, 'Please enter a valid email address.'); valid = false; }
    if (!subjectEl.value) { setError(subjectEl, 'Please select a subject.'); valid = false; }
    if (!messageEl.value.trim() || messageEl.value.trim().length < 20) {
      setError(messageEl, 'Message must be at least 20 characters.'); valid = false;
    }

    if (!valid) return;

    // Loading state
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    // Simulate async send (replace with real fetch / EmailJS / Formspree)
    setTimeout(function () {
      form.style.display = 'none';
      if (successBox) successBox.classList.add('visible');
    }, 1200);
  });

})();
