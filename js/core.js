/* ============================================================
   CORE.JS — cursor, scroll progress, nav, hamburger, year
   Loaded on every page.
   ============================================================ */

(function () {
  'use strict';

  /* ── FOOTER YEAR ── */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── SCROLL PROGRESS BAR ── */
  const pb = document.getElementById('progress-bar');
  if (pb) {
    window.addEventListener('scroll', function () {
      const max  = document.body.scrollHeight - window.innerHeight;
      const pct  = max > 0 ? (window.scrollY / max) * 100 : 0;
      pb.style.width = pct.toFixed(2) + '%';
    }, { passive: true });
  }

  /* ── CUSTOM CURSOR (desktop only) ── */
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');

  if (cursor && ring && window.matchMedia('(pointer: fine)').matches) {
    let mx = -100, my = -100;
    let rx = -100, ry = -100;

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });

    (function animRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx.toFixed(2) + 'px';
      ring.style.top  = ry.toFixed(2) + 'px';
      requestAnimationFrame(animRing);
    })();

    // hover state on interactive elements
    const interactiveSelector = 'a, button, [data-acc], [data-tab], [data-exp], input, textarea, select, .skill-card, .proj-card, .cert-card, .stat-cell, .filter-btn, .tool-tag, .social-link, .contact-card';
    function addHoverListeners(root) {
      root.querySelectorAll(interactiveSelector).forEach(function (el) {
        el.addEventListener('mouseenter', function () { document.body.classList.add('cursor-hover'); });
        el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-hover'); });
      });
    }
    addHoverListeners(document);
  }

  /* ── HAMBURGER / MOBILE MENU ── */
  const ham     = document.getElementById('hamburger');
  const mobMenu = document.getElementById('mobileMenu');
  if (ham && mobMenu) {
    ham.addEventListener('click', function () {
      const open = ham.classList.toggle('open');
      mobMenu.classList.toggle('open', open);
      ham.setAttribute('aria-expanded', String(open));
    });

    // close on link click
    mobMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        ham.classList.remove('open');
        mobMenu.classList.remove('open');
      });
    });
  }

  /* ── ACTIVE NAV LINK ── */
  // Mark the current page's nav link as active based on href
  (function setActiveLink() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function (a) {
      const href = a.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        a.classList.add('nav-active');
      }
    });
  })();

})();
