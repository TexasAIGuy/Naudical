/* ============================================================
   PAGES/PROJECTS.JS — filter buttons, 3-D tilt cards
   ============================================================ */

(function () {
  'use strict';

  /* ── FILTER BUTTONS ── */
  var filterBtns  = document.querySelectorAll('.filter-btn');
  var projCards   = document.querySelectorAll('.proj-card[data-category]');
  var countEl     = document.getElementById('results-count');

  function updateCount() {
    var visible = document.querySelectorAll('.proj-card[data-category]:not(.hidden)').length;
    if (countEl) countEl.innerHTML = 'Showing <span>' + visible + '</span> project' + (visible !== 1 ? 's' : '');
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.dataset.filter;
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      projCards.forEach(function (card) {
        var cardCats = card.dataset.category.split(' ');
        var show     = cat === 'all' || cardCats.indexOf(cat) !== -1;
        if (show) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
      updateCount();
    });
  });
  updateCount();

  /* ── 3-D TILT CARDS ── */
  document.querySelectorAll('.proj-card.tilt-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width  - 0.5;
      var y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = 'perspective(900px) rotateY(' + (x * 9) + 'deg) rotateX(' + (-y * 9) + 'deg) translateY(-4px)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

})();
