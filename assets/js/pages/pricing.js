/* ============================================================
   PRICING PAGE - monthly plans (from catalog.js) + custom plan form.
   ============================================================ */
(function () {
  'use strict';
  var C = window.CATALOG, P = window.PD;
  if (!C || !P) return;
  var esc = P.esc, I = P.icon, $ = P.$, $$ = P.$$;

  // These match the budget list in the request form (main.js), so the choice carries over
  var BUDGETS = {
    BDT: ['Under BDT 15,000', 'BDT 15,000-30,000', 'BDT 30,000-60,000', 'BDT 60,000+', 'Not decided'],
    USD: ['Under USD 300', 'USD 300-600', 'USD 600-1,200', 'USD 1,200+', 'Not decided']
  };

  // HIDDEN PRICES: currency switch
  // $$('[data-currency-slot]').forEach(function (slot) { slot.outerHTML = P.currencySwitch(); });

  function renderPlans() {
    $('#plans').innerHTML = C.plans.map(function (p) {
      // HIDDEN PRICES: var interest = p.name + ' monthly plan (' + P.money(p.bdt, p.usd) + ' / month)';
      var interest = p.name + ' monthly plan';
      return '<article class="panel plan' + (p.highlight ? ' highlight' : '') + '">' +
        (p.highlight ? '<span class="badge">Balanced starting point</span>' : '') +
        '<div class="plan-name"><span class="ic-box">' + I(p.icon) + '</span><h3>' + esc(p.name) + '</h3></div>' +
        (p.bestFor ? '<span class="plan-best">Best for: ' + esc(p.bestFor) + '</span>' : '') +
        '<p>' + esc(p.desc) + '</p>' +
        /* HIDDEN PRICES: '<div class="price">' + P.money(p.bdt, p.usd) + ' <small>/ month</small></div>' + */
        '<ul class="checklist">' + p.includes.map(function (x) { return '<li>' + I('check') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' +
        '<button class="btn' + (p.highlight ? ' btn-accent' : ' btn-out') + '" data-open="consult" data-interest="' + esc(interest) + '">Discuss ' + esc(p.name) + '</button>' +
      '</article>';
    }).join('');
    renderCompare();
  }

  // "Compare all features" table (rows from catalog.js planCompare)
  function renderCompare() {
    var t = $('#planCompare');
    if (!t || !C.planCompare) return;
    var hl = C.plans.map(function (p) { return p.highlight ? ' class="hl"' : ''; });
    function cell(v, i) {
      var inner = v === true ? I('check') + '<span class="sr-only">Included</span>'
        : (v === false || v === '' || v == null) ? '<span class="cmp-no" aria-hidden="true">–</span><span class="sr-only">Not included</span>'
        : esc(v);
      return '<td' + hl[i] + '>' + inner + '</td>';
    }
    t.innerHTML = '<caption class="sr-only">Compare the monthly plans</caption>' +
      '<thead><tr><td></td>' + C.plans.map(function (p, i) {
        return '<th scope="col"' + hl[i] + '>' + esc(p.name) + /* HIDDEN PRICES: '<small>' + esc(P.money(p.bdt, p.usd)) + ' / month</small>' + */ '</th>';
      }).join('') + '</tr></thead>' +
      C.planCompare.map(function (g) {
        return '<tbody><tr class="cmp-group"><th scope="colgroup" colspan="' + (C.plans.length + 1) + '">' + esc(g.group) + '</th></tr>' +
          g.rows.map(function (r) {
            return '<tr><th scope="row">' + esc(r[0]) + '</th>' + r.slice(1).map(cell).join('') + '</tr>';
          }).join('') + '</tbody>';
      }).join('');
  }

  // coloured platform logos for each service row (one main logo, or up to three small ones)
  var LOGOS = { 'social': ['lg-fb', 'lg-ig', 'lg-in'], 'google-ads': ['lg-gads'], 'youtube': ['lg-yt'], 'search': ['lg-google', 'lg-chatgpt', 'lg-gemini'], 'content': ['lg-palette'], 'website': ['lg-browser'], 'automation': ['lg-wa', 'lg-mail', 'lg-bot'] };
  $('#planServices').innerHTML = C.categories.map(function (c, i) {
    return '<label class="choice"><input type="checkbox" name="service" value="' + esc(c.name) + '">' +
      '<span class="lgs n' + (LOGOS[c.id] || []).length + '" aria-hidden="true">' + (LOGOS[c.id] ? LOGOS[c.id].map(function (l) { return '<svg class="ic"><use href="#' + l + '"/></svg>'; }).join('') : I(c.icon)) + '</span><span><strong>' + esc(c.name) + '</strong><small>' + esc(c.short) + '</small></span></label>';
  }).join('');

  function renderBudget() {
    var box = $('#planBudget');
    var picked = $('input[name="budget"]:checked', box);
    var idx = picked ? Number(picked.getAttribute('data-idx')) : 4;   // keep the same choice when currency changes
    box.innerHTML = BUDGETS[P.currency()].map(function (b, i) {
      return '<label class="choice"><input type="radio" name="budget" data-idx="' + i + '" value="' + esc(b) + '"' + (i === idx ? ' checked' : '') + '>' + esc(b) + '</label>';
    }).join('');
  }

  renderPlans();
  renderBudget();
  P.syncCurrency();
  document.addEventListener('pd:currency', function () { renderPlans(); renderBudget(); });

  $('#planForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var services = $$('input[name="service"]:checked').map(function (x) { return x.value; });
    var budget = ($('input[name="budget"]:checked') || {}).value || '';
    var goal = $('#planGoal').value;
    var err = $('#planErr');
    if (!services.length || !goal) {
      err.hidden = false;
      err.textContent = !services.length ? 'Please choose at least one service.' : 'Please select your primary goal.';
      return;
    }
    err.hidden = true;
    P.requestForm('consult', {
      interest: 'Custom plan - ' + services.join(', ') + ' · Budget: ' + budget + ' · Goal: ' + goal,
      goal: goal,
      budget: budget === 'Not decided' ? '' : budget
    });
  });
})();
