/* ============================================================
   PAGES/ABOUT.JS — experience tab switcher
   ============================================================ */

(function () {
  'use strict';

  var expNav = document.getElementById('expNav');
  if (!expNav) return;

  expNav.addEventListener('click', function (e) {
    var btn = e.target.closest('.exp-nav-btn');
    if (!btn) return;

    document.querySelectorAll('.exp-nav-btn').forEach(function (b) { b.classList.remove('active'); });
    document.querySelectorAll('.exp-panel').forEach(function (p) { p.classList.remove('active'); });

    btn.classList.add('active');
    var panel = document.getElementById(btn.dataset.exp);
    if (panel) panel.classList.add('active');
  });

})();
