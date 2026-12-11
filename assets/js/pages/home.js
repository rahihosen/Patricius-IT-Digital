/* ============================================================
   HOME PAGE
   - "From ..." price on each service card (lowest price per category)
   - Pricing cards and the growth-stage plan strips (from catalog.js plans)
   - Growth-stage tabs (click, arrow keys, Home / End)
   - Testimonials from config.js (section stays hidden while the list is empty)
   - FAQ card: founder name, title and photo from config.js
   Everything follows the BDT / USD switch.
   ============================================================ */
(function () {
  'use strict';
  var C = window.CATALOG, P = window.PD;
  if (!C || !P) return;
  var esc = P.esc, I = P.icon, S = window.SITE || {};

  var UNIT = {
    'month': '/month', 'setup': ' setup', 'project': '/project', 'design': '/design', 'video': '/video',
    'image': '/image', 'article': '/article', 'page': '/page'
  };
  // stage colour for each plan's "Best for" label (matches the stage tabs)
  var STAGE_COLOR = { 'Just launched': 'var(--st-launch)', 'Growing': 'var(--st-grow)', 'Established': 'var(--st-scale)' };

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

  function plan(name) { return (C.plans || []).filter(function (x) { return x.name === name; })[0]; }
  function check(x) { return '<li>' + I('check') + '<span>' + esc(x) + '</span></li>'; }

  function render() {
    P.$$('[data-from]').forEach(function (el) {
      var it = lowest[el.getAttribute('data-from')];
      if (!it) { el.textContent = ''; return; }
      /* HIDDEN PRICES: "From" price on service cards
      var unit = UNIT[it.unit.replace('from/', '')] || '';
      el.innerHTML = '<small>From</small> <b>' + esc(P.money(it.bdt, it.usd)) + '</b><small>' + esc(unit) + '</small>';
      */
      el.textContent = '';
    });

    // Pricing: one card per monthly plan
    var box = P.$('#homePlans');
    if (box && C.plans) {
      box.innerHTML = C.plans.map(function (p) {
        var price = P.money(p.bdt, p.usd);
        // HIDDEN PRICES: var interest = p.name + ' monthly plan (' + price + ' / month)';
        var interest = p.name + ' monthly plan';
        var includes = p.includes.filter(function (x) { return x !== p.reporting; });
        return '<article class="pp' + (p.highlight ? ' hl' : '') + '"' + (STAGE_COLOR[p.bestFor] ? ' style="--st:' + STAGE_COLOR[p.bestFor] + '"' : '') + '>' +
          (p.highlight ? '<span class="pp-badge">Balanced starting point</span>' : '') +
          (p.bestFor ? '<span class="pp-best">Best for: ' + esc(p.bestFor) + '</span>' : '') +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p class="pp-desc">' + esc(p.desc) + '</p>' +
          /* HIDDEN PRICES: '<div class="pp-price">' + esc(price) + ' <small>/ month</small></div>' + */
          '<p class="pp-ads">Ad spend not included</p>' +
          '<ul>' + includes.map(check).join('') + '</ul>' +
          (p.reporting ? '<div class="pp-meta">' + I('chart') + '<span>Reporting: ' + esc(p.reporting) + '</span></div>' : '') +
          '<button class="btn' + (p.highlight ? ' btn-accent' : ' btn-out') + '" data-open="consult" data-interest="' + esc(interest) + '">Discuss the ' + esc(p.name) + ' plan</button>' +
        '</article>';
      }).join('');
    }

    // Growth stages: the plan strip under each stage (plan name set in index.html)
    P.$$('[data-stage-plan]').forEach(function (el) {
      var p = plan(el.getAttribute('data-stage-plan'));
      if (!p) { el.hidden = true; return; }
      var stage = el.getAttribute('data-stage-name') || '';
      el.innerHTML =
        '<div class="gs-pname">' + I(p.icon || 'layers') + '<div><span class="gs-k">Where we\'d usually start</span><b>' + esc(p.name) + ' plan</b><small>' + esc(p.desc) + '</small></div></div>' +
        '<ul class="gs-pinc">' + p.includes.slice(0, 3).map(check).join('') + '</ul>' +
        '<div class="gs-pcta">' +
          /* HIDDEN PRICES: '<div class="gs-price"><b>' + esc(P.money(p.bdt, p.usd)) + '</b><small>/ month</small></div>' + */
          '<button class="btn btn-accent" data-open="consult" data-interest="' + esc(stage + ' stage - ' + p.name + ' plan') + '">Discuss my growth goals ' + I('arrow') + '</button>' +
          '<span class="gs-pnote">Ad spend separate &middot; <a href="pricing.html#packages" data-page>Compare plans</a></span>' +
        '</div>';
    });
  }

  // Growth-stage tabs
  var picker = P.$('#stagePicker');
  if (picker) {
    var tabs = P.$$('[role="tab"]', picker);
    picker.classList.add('js');
    var select = function (tab, focus) {
      tabs.forEach(function (t, i) {
        var on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        if (on) picker.style.setProperty('--gs-i', i);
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

  // Testimonials: only real ones from config.js (testimonials: [{ quote, name, role, company, photo }])
  var quotes = (S.testimonials || []).filter(function (q) { return q && q.quote && q.name; });
  var qs = P.$('#testimonials');
  if (qs && quotes.length) {
    P.$('#quoteGrid').innerHTML = quotes.map(function (q) {
      var who = [q.role, q.company].filter(Boolean).join(', ');
      var ini = q.name.split(' ').filter(Boolean).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
      return '<figure class="q"><blockquote>' + esc(q.quote) + '</blockquote><figcaption>' +
        (q.photo ? '<img src="' + esc(q.photo) + '" alt="">' : '<span class="q-ini" aria-hidden="true">' + esc(ini) + '</span>') +
        '<span><b>' + esc(q.name) + '</b>' + (who ? '<small>' + esc(who) + '</small>' : '') + '</span></figcaption></figure>';
    }).join('');
    qs.hidden = false;
  }

  // HIDDEN PRICES: currency switch
  // P.$$('[data-home-currency]').forEach(function (slot) { slot.outerHTML = P.currencySwitch(); });
  P.syncCurrency();

  // FAQ card: founder name, title and photo (or initials) from config.js
  var F = S.founder || {};
  var av = P.$('#askAvatar');
  if (av) {
    var who = F.name || S.name || '';
    if (F.photo) av.innerHTML = '<img src="' + esc(F.photo) + '" alt="">';
    else av.textContent = who.split(' ').filter(Boolean).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
    P.$('#askName').textContent = who;
    P.$('#askTitle').textContent = F.name ? (F.title || '') : '';
  }
  render();
  document.addEventListener('pd:currency', render);
})();
