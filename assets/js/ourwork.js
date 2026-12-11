/* Our Work pages: country filter, insight filter and the article table of contents. */
(function () {
  'use strict';

  /* Country filter on the Our Work page (buttons in #ft filter the cards in #grid). */
  function wireFilter(btnBox, grid, attr) {
    var box = document.getElementById(btnBox), g = document.getElementById(grid);
    if (!box || !g) return;
    var buttons = box.querySelectorAll('button');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) {
          var on = x === b;
          x.classList.toggle('on', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        var v = b.getAttribute('data-v');
        g.querySelectorAll('.card').forEach(function (c) {
          c.classList.toggle('hide', !(v === 'All' || c.getAttribute(attr) === v));
        });
      });
      b.setAttribute('aria-pressed', b.classList.contains('on') ? 'true' : 'false');
    });
  }
  wireFilter('ft', 'grid', 'data-group');     // stories by country
  wireFilter('ic', 'igrid', 'data-cat');      // insights by topic

  /* Article table of contents: smooth scroll to the section. */
  document.querySelectorAll('.toc-l').forEach(function (l) {
    l.setAttribute('role', 'link');
    l.setAttribute('tabindex', '0');
    function go() {
      var t = document.getElementById(l.getAttribute('data-to'));
      if (t) t.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
    l.addEventListener('click', go);
    l.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
})();
