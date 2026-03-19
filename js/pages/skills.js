/* ============================================================
   PAGES/SKILLS.JS — skill tabs, bar animation on switch
   ============================================================ */

(function () {
  'use strict';

  /* ── SKILL TABS ── */
  var tabsBar = document.getElementById('skillTabsBar');
  if (!tabsBar) return;

  tabsBar.addEventListener('click', function (e) {
    var btn = e.target.closest('.skill-tab');
    if (!btn) return;

    // deactivate all
    document.querySelectorAll('.skill-tab').forEach(function (b) { b.classList.remove('active'); });
    document.querySelectorAll('.skill-panel').forEach(function (p) { p.classList.remove('active'); });

    // activate clicked
    btn.classList.add('active');
    var panel = document.getElementById(btn.dataset.tab);
    if (panel) {
      panel.classList.add('active');
      if (window.RT && window.RT.animateBars) {
        window.RT.animateBars(panel);
      }
    }
  });

  // Animate first visible panel's bars after page load
  var firstPanel = document.querySelector('.skill-panel.active');
  if (firstPanel) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        if (window.RT && window.RT.animateBars) window.RT.animateBars(firstPanel);
        io.unobserve(firstPanel);
      }
    }, { threshold: 0.1 });
    io.observe(firstPanel);
  }

})();
