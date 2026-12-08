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

    // "Who we help": the plan card for each stage (plan name set in index.html)
    P.$$('[data-stage-plan]').forEach(function (el) {
      var p = (C.plans || []).filter(function (x) { return x.name === el.getAttribute('data-stage-plan'); })[0];
      if (!p) { el.hidden = true; return; }
      var stage = el.getAttribute('data-stage-name') || '';
      el.innerHTML =
        '<span class="sp-kicker">Where we\'d usually start</span>' +
        '<div class="sp-name"><span class="sp-ic">' + P.icon(p.icon || 'layers') + '</span><div><b>' + P.esc(p.name) + ' plan</b><small>' + P.esc(p.desc) + '</small></div></div>' +
        '<div class="sp-price"><b>' + P.esc(P.money(p.bdt, p.usd)) + '</b><small>/ month</small></div>' +
        '<ul class="sp-inc">' + p.includes.slice(0, 3).map(function (x) { return '<li>' + P.icon('check') + '<span>' + P.esc(x) + '</span></li>'; }).join('') + '</ul>' +
        '<button class="btn btn-accent" data-open="consult" data-interest="' + P.esc(stage + ' stage - ' + p.name + ' plan') + '">Get a plan for my stage ' + P.icon('arrow') + '</button>' +
        '<a class="sp-link" href="pricing.html#packages" data-page>Compare all plans ' + P.icon('arrow') + '</a>' +
        '<p class="sp-note">Proposed fee, confirmed after a free consultation. Ad spend is separate.</p>';
    });
  }

  // "Who we help": stage tabs (click, or arrow keys / Home / End when a tab has focus)
  var picker = P.$('#stagePicker');
  if (picker) {
    var tabs = P.$$('[role="tab"]', picker);
    picker.classList.add('js');
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault();
        select(tabs[(n + tabs.length) % tabs.length], true);
      });
    });
    select(tabs[0]);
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
