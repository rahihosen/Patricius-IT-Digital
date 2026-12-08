/* ============================================================
   SERVICES PAGE - builds one section per service category from
   assets/js/data/catalog.js (names, prices, scope live there).
   ============================================================ */
(function () {
  'use strict';
  var C = window.CATALOG, P = window.PD, root = document.getElementById('svcRoot');
  if (!C || !P || !root) return;
  var esc = P.esc, I = P.icon;

  var UNITS = {
    'month': 'per month', 'setup': 'one-time setup', 'project': 'per project', 'design': 'per design',
    'video': 'per video', 'image': 'per image', 'article': 'per article', 'page': 'per page',
    'from/month': 'per month', 'from/setup': 'one-time setup', 'from/project': 'per project', 'from/video': 'per video',
    'custom': 'based on scope', 'pending/free': 'scope to be confirmed'
  };
  function price(it) {
    if (it.bdt === null || it.bdt === undefined) return it.unit === 'pending/free' ? 'Request an audit' : 'Custom quote';
    return (it.unit.indexOf('from/') === 0 ? 'From ' : '') + P.money(it.bdt, it.usd);
  }
  function billing(it) {
    if (it.unit.indexOf('month') !== -1) return 'Monthly service (30-day cycle).';
    if (it.unit === 'pending/free') return 'Agreed after reviewing your website.';
    return 'Timeline agreed after the scope is confirmed.';
  }

  // "Recommended" label: names listed per category in catalog.js (recommended)
  function isRec(c, it) { return ((C.recommended || {})[c.id] || []).indexOf(it.name) !== -1; }

  // which group / service is open in each category
  var state = C.categories.map(function () { return { g: 0, i: 0 }; });

  function sectionHTML(c, ci) {
    return '<section class="section svc-cat" id="' + c.id + '" aria-labelledby="h-' + c.id + '">' +
      '<div class="wrap">' +
        '<div class="svc-head">' +
          '<span class="ic-box">' + I(c.icon) + '</span>' +
          '<div><h2 id="h-' + c.id + '">' + esc(c.name) + ' <em>for SaaS</em></h2><p>' + esc(c.desc) + '</p></div>' +
          P.currencySwitch() +
        '</div>' +
        '<div class="grp-tabs" role="tablist" aria-label="' + esc(c.name) + ' groups">' +
          c.groups.map(function (g, gi) {
            return '<button type="button" role="tab" data-c="' + ci + '" data-g="' + gi + '" aria-selected="' + (gi === 0) + '">' + esc(g.name) + '</button>';
          }).join('') +
        '</div>' +
        '<p class="grp-desc" data-desc="' + ci + '"></p>' +
        '<div class="explorer">' +
          '<div class="svc-side" data-side="' + ci + '" aria-label="Services"></div>' +
          '<div>' +
            '<div class="svc-pick"><label class="sr-label" for="pick-' + ci + '">Choose a service</label>' +
            '<select class="field" id="pick-' + ci + '" data-pick="' + ci + '"></select></div>' +
            '<article class="panel svc-detail" data-detail="' + ci + '" aria-live="polite"></article>' +
          '</div>' +
        '</div>' +
        (c.id === 'search' ? searchExtras() : '') +
        '<p class="legal-note">Indicative starting fees. Final scope and prices are confirmed before work begins. Ad spend and external tools are separate where applicable.</p>' +
      '</div>' +
    '</section>';
  }

  function searchExtras() {
    return '<div class="trio-cards">' +
      '<div class="panel"><h3>Three ways people find answers today</h3><p>SEO helps people find your website. AEO helps search systems extract direct answers. GEO helps AI tools understand and reference your content.</p>' +
      '<a class="link" href="resources.html#articles">Learn the difference ' + I('arrow') + '</a></div>' +
      '<div class="panel"><h3>See where you could improve.</h3><p>Request an initial SEO and AI visibility review. Our team will confirm what is included.</p>' +
      '<button class="btn btn-out" data-open="trial" data-interest="SEO and AI visibility audit">Request an audit</button></div>' +
    '</div>';
  }

  function renderGroup(ci) {
    var c = C.categories[ci], s = state[ci], g = c.groups[s.g];
    root.querySelectorAll('[data-c="' + ci + '"][data-g]').forEach(function (b) {
      b.setAttribute('aria-selected', Number(b.getAttribute('data-g')) === s.g);
    });
    var desc = root.querySelector('[data-desc="' + ci + '"]');
    desc.textContent = g.desc || '';
    desc.hidden = !g.desc;
    root.querySelector('[data-side="' + ci + '"]').innerHTML = g.items.map(function (it, i) {
      return '<button type="button" data-c="' + ci + '" data-i="' + i + '"' + (i === s.i ? ' aria-current="true"' : '') + '>' +
        '<span>' + esc(it.name) + (isRec(c, it) ? '<em class="rec">' + I('star') + 'Recommended</em>' : '') + '</span><small>' + esc(price(it)) + '</small></button>';
    }).join('');
    root.querySelector('[data-pick="' + ci + '"]').innerHTML = g.items.map(function (it, i) {
      return '<option value="' + i + '"' + (i === s.i ? ' selected' : '') + '>' + esc(it.name) + (isRec(c, it) ? ' (recommended)' : '') + ' - ' + esc(price(it)) + '</option>';
    }).join('');
    renderDetail(ci);
  }

  function renderDetail(ci) {
    var c = C.categories[ci], s = state[ci], g = c.groups[s.g], it = g.items[s.i];
    var interest = it.name + ' (' + c.name + ')';
    var box = root.querySelector('[data-detail="' + ci + '"]');
    box.innerHTML =
      '<div class="svc-top">' +
        '<div><span class="chip">' + esc(g.name) + '</span>' + (isRec(c, it) ? '<span class="chip chip-rec">' + I('star') + 'Recommended starting point</span>' : '') + '<h3>' + esc(it.name) + '</h3><p>' + esc(it.desc) + '</p></div>' +
        '<div class="pricebox"><div class="small">Proposed starting fee</div><div class="price">' + esc(price(it)) + '</div><div class="small">' + esc(UNITS[it.unit] || it.unit) + '</div></div>' +
      '</div>' +
      '<div class="svc-facts">' +
        '<div><h4>What’s included</h4><ul class="checklist">' + it.includes.map(function (x) { return '<li>' + I('check') + '<span>' + esc(x.charAt(0).toUpperCase() + x.slice(1)) + '</span></li>'; }).join('') + '</ul></div>' +
        '<div><h4>How a business could use it</h4><p>' + esc(it.example) + '</p>' +
          '<h4>How we measure success</h4><p>' + esc(it.measure) + '</p>' +
          '<h4>Duration / billing</h4><p>' + billing(it) + '</p></div>' +
      '</div>' +
      '<div class="excl">' + I('ban') + '<span><strong>Not included:</strong> ' + esc(it.excludes) + '.</span></div>' +
      '<div class="actions">' +
        '<button class="btn" data-open="consult" data-interest="' + esc(interest) + '">Request Free Consultation</button>' +
        '<button class="btn btn-out" data-open="trial" data-interest="' + esc(interest) + '">Request Free Trial</button>' +
        '<a class="link" href="pricing.html#custom">Build a custom plan ' + I('arrow') + '</a>' +
      '</div>';
    // replay the small fade-in
    box.classList.remove('svc-detail'); void box.offsetWidth; box.classList.add('svc-detail');
  }

  root.innerHTML = C.categories.map(sectionHTML).join('');
  C.categories.forEach(function (c, ci) { renderGroup(ci); });
  P.syncCurrency();

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-c]');
    if (!b) return;
    var ci = Number(b.getAttribute('data-c'));
    if (b.hasAttribute('data-g')) { state[ci] = { g: Number(b.getAttribute('data-g')), i: 0 }; renderGroup(ci); }
    else if (b.hasAttribute('data-i')) {
      state[ci].i = Number(b.getAttribute('data-i'));
      root.querySelectorAll('[data-side="' + ci + '"] button').forEach(function (x) {
        if (Number(x.getAttribute('data-i')) === state[ci].i) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current');
      });
      root.querySelector('[data-pick="' + ci + '"]').value = state[ci].i;
      renderDetail(ci);
    }
  });
  root.addEventListener('change', function (e) {
    var sel = e.target.closest('select[data-pick]');
    if (!sel) return;
    var ci = Number(sel.getAttribute('data-pick'));
    state[ci].i = Number(sel.value);
    renderDetail(ci);
  });
  document.addEventListener('pd:currency', function () { C.categories.forEach(function (c, ci) { renderGroup(ci); }); });

  // sections are built by script, so jump to #search etc. ourselves once they exist
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
  }
})();
