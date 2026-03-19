/* ============================================================
   PAGES/HOME.JS — typewriter, service accordion
   ============================================================ */

(function () {
  'use strict';

  /* ── TYPEWRITER ── */
  var roles = [
    'Cloud Architect',
    'ML Engineer: Data Pipelines, Migrations, Model Deployments',
    'Full Stack Developer',
    'Python, JavaScript, Node.js, React, SQL, PostgreSQL, MongoDB',
    'SQL, PostgreSQL, MongoDB, Sequelize',
    'CyberSecurity Leader',
    'M&A IT Integrator'
  ];
  var ri = 0, ci = 0, deleting = false;
  var tw = document.getElementById('typewriter-text');

  function type() {
    if (!tw) return;
    var word = roles[ri];
    if (!deleting) {
      ci++;
      tw.textContent = word.slice(0, ci);
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      ci--;
      tw.textContent = word.slice(0, ci);
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
      }
    }
    setTimeout(type, deleting ? 52 : 95);
  }
  if (tw) setTimeout(type, 1100);

  /* ── SERVICE ACCORDION ── */
  document.querySelectorAll('[data-acc]').forEach(function (header) {
    header.addEventListener('click', function () {
      var id   = header.dataset.acc;
      var body = document.getElementById(id);
      var isOpen = header.classList.contains('open');

      // close all
      document.querySelectorAll('.service-header').forEach(function (h) { h.classList.remove('open'); });
      document.querySelectorAll('.service-body').forEach(function (b) { b.style.maxHeight = '0'; });

      if (!isOpen) {
        header.classList.add('open');
        body.style.maxHeight = (body.scrollHeight + 80) + 'px';
      }
    });
  });

})();
