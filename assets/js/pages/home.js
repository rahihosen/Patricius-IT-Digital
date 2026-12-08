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

    // pricing preview: one row per monthly plan
    var box = P.$('#homePlans');
    if (box && C.plans) {
      box.innerHTML = C.plans.map(function (p) {
        return '<a class="plan-row' + (p.highlight ? ' is-hl' : '') + '" href="pricing.html#packages" data-page>' +
          '<span class="plan-ic">' + P.icon(p.icon || 'layers') + '</span>' +
          '<span class="plan-txt"><b>' + P.esc(p.name) + (p.highlight ? ' <em class="plan-badge">Balanced starting point</em>' : '') + '</b>' +
          '<small>' + P.esc(p.desc) + '</small></span>' +
          '<span class="plan-price"><b>' + P.esc(P.money(p.bdt, p.usd)) + '</b><small>/month</small></span>' +
          '<span class="plan-go" aria-hidden="true">' + P.icon('arrow') + '</span></a>';
      }).join('');
    }
  }

  P.$$('[data-home-currency]').forEach(function (slot) { slot.outerHTML = P.currencySwitch(); });
  P.syncCurrency();

  // FAQ card: founder name, title and photo (or initials) from config.js
  var S = window.SITE || {}, F = S.founder || {};
  var av = P.$('#askAvatar');
  if (av) {
    var who = F.name || S.name || '';
    if (F.photo) av.innerHTML = '<img src="' + P.esc(F.photo) + '" alt="">';
    else av.textContent = who.split(' ').filter(Boolean).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
    P.$('#askName').textContent = who;
    P.$('#askTitle').textContent = F.name ? (F.title || '') : '';
  }
  render();
  document.addEventListener('pd:currency', render);
})();
