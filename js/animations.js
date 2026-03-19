/* ============================================================
   ANIMATIONS.JS — IntersectionObserver, reveal, counters
   Loaded on every page.
   ============================================================ */

(function () {
  'use strict';

  /* ── REVEAL ON SCROLL ── */
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  function observeAll() {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger').forEach(function (el) {
      revealObserver.observe(el);
    });
  }
  observeAll();

  /* ── COUNTER ANIMATION ── */
  // Looks for elements with [data-target] inside revealed elements
  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('[data-target]').forEach(function (el) {
    counterObserver.observe(el);
  });

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1200;
    const isFloat  = target % 1 !== 0;
    const start    = performance.now();

    function step(now) {
      const elapsed = Math.min(now - start, duration);
      const progress = easeOutCubic(elapsed / duration);
      const value    = target * progress;
      el.textContent = prefix + (isFloat ? value.toFixed(1) : Math.round(value)) + suffix;
      if (elapsed < duration) requestAnimationFrame(step);
      else el.textContent = prefix + target + suffix;
    }
    requestAnimationFrame(step);
  }

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  /* ── SKILL BAR ANIMATION ── */
  // Animates .skill-bar-fill elements when they enter the viewport
  const barObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.skill-bar-fill[data-w]').forEach(function (bar) {
        // small timeout so the CSS transition fires after display:block
        setTimeout(function () { bar.style.width = bar.dataset.w + '%'; }, 80);
      });
      barObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  // Observe panels that may contain bars (tabs handle their own)
  document.querySelectorAll('.skill-panel.active, .skill-panel-grid').forEach(function (el) {
    barObserver.observe(el);
  });

  /* ── PUBLIC HELPER: animate bars in a given container ── */
  // Called by skills.js when switching tabs
  window.RT = window.RT || {};
  window.RT.animateBars = function (container) {
    if (!container) return;
    container.querySelectorAll('.skill-bar-fill[data-w]').forEach(function (bar) {
      bar.style.width = '0';
    });
    setTimeout(function () {
      container.querySelectorAll('.skill-bar-fill[data-w]').forEach(function (bar) {
        bar.style.width = bar.dataset.w + '%';
      });
    }, 60);
  };

})();
