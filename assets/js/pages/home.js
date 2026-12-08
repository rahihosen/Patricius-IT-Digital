/* ============================================================
   HOME PAGE - fills the "From ..." price on each service card
   from assets/js/data/catalog.js (the same prices as the
   Services page), and follows the BDT / USD switch.
   ============================================================ */
(function () {
  'use strict';
  var C = window.CATALOG, P = window.PD;
  if (!C || !P) return;

  var UNIT = {
    'month': '/month', 'setup': ' setup', 'project': '/project', 'design': '/design', 'video': '/video',
    'image': '/image', 'article': '/article', 'page': '/page'
  };

  // lowest priced service in each category
  var lowest = {};
  C.categories.forEach(function (c) {
    c.groups.forEach(function (g) {
      g.items.forEach(function (it) {
        if (it.bdt === null || it.bdt === undefined) return;
        if (!lowest[c.id] || it.bdt < lowest[c.id].bdt) lowest[c.id] = it;
      });
    });
  });

  function render() {
    P.$$('[data-from]').forEach(function (el) {
      var it = lowest[el.getAttribute('data-from')];
      if (!it) { el.textContent = ''; return; }
      var unit = UNIT[it.unit.replace('from/', '')] || '';
      el.innerHTML = '<small>From</small> <b>' + P.esc(P.money(it.bdt, it.usd)) + '</b><small>' + P.esc(unit) + '</small>';
    });
  }

  var slot = P.$('[data-home-currency]');
  if (slot) { slot.outerHTML = P.currencySwitch(); P.syncCurrency(); }
  render();
  document.addEventListener('pd:currency', render);
})();
