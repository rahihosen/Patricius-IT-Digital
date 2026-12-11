/* ============================================================
   SERVICE PAGES - each category has its own page (body data-service="<id>"),
   built from assets/js/data/catalog.js (names, prices, scope live there).
   Every service has a direct link: google-ads.html#<service-name>.
   Phones show the services as accordion cards. services.html only lists the categories.
   ============================================================ */
(function () {
  'use strict';
  // old links such as services.html#social now open that service's own page
  var PAGES = { 'social': 'social-media-marketing.html', 'google-ads': 'google-ads.html', 'youtube': 'youtube-marketing.html', 'search': 'seo-aeo-geo.html', 'content': 'content-creative-production.html', 'website': 'website-conversion-optimization.html', 'automation': 'marketing-ai-automation.html' };
  var only = document.body.getAttribute('data-service');
  if (!only) { var old = location.hash.slice(1); if (PAGES[old]) location.replace(PAGES[old]); return; }

  var C = window.CATALOG, P = window.PD, root = document.getElementById('svcRoot');
  if (!C || !P || !root) return;
  var CI = C.categories.map(function (c) { return c.id; }).indexOf(only);
  if (CI < 0) return;
  var phone = window.matchMedia('(max-width:780px)');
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

  /* ---------- Backgrounds: big platform logos + floating icons per category ----------
     main:  large logos behind the section heading (change with the selected group)
     fl:    up to 8 floating icons per group. They glide to new places when the group changes.
     tint:  colours of the soft moving gradient. Logo ids (lg-...) and icons (i-...) come from the sprite in layout.js. */
  var LAY = [
    [[3,24,58],[94,24,56],[5,42,48],[93,40,52],[4,62,60],[95,58,46],[7,84,50],[92,80,56]],
    [[6,20,52],[91,30,56],[3,36,56],[95,50,50],[7,56,46],[92,68,58],[4,78,54],[89,92,48]],
    [[3,28,62],[95,16,48],[8,48,54],[90,36,58],[4,70,48],[94,60,60],[9,90,52],[92,86,46]]
  ];
  var BG = {
    'social': { tint: ['#1877F2', '#E1458B'], groups: [
      { main: ['lg-fb', 'lg-ig'], lay: 0, fl: ['lg-fb', 'lg-ig', 'i-heart', 'i-users', 'i-chart', 'i-megaphone', 'lg-ig', 'lg-fb'] },
      { main: ['lg-in'], lay: 1, fl: ['i-network', 'i-chart', 'i-users', 'i-target', 'i-handshake', 'i-mail', 'i-slides', 'i-send'] },
      { main: ['lg-fb', 'lg-ig', 'lg-in'], lay: 2, fl: ['lg-yt', 'lg-tt', 'lg-x', 'lg-fb', 'lg-ig', 'lg-in', 'lg-tt', 'lg-x'] }
    ] },
    'google-ads': { tint: ['#4285F4', '#FBBC04'], groups: [
      { main: ['lg-google'], lay: 0, fl: ['lg-gads', 'i-search', 'i-chart', 'i-cursor', 'i-target', 'i-megaphone', 'lg-gads', 'i-sliders'] },
      { main: ['lg-google'], lay: 1, fl: ['i-chart', 'i-gear', 'i-target', 'lg-gads', 'i-check', 'i-search', 'i-sliders', 'i-chart'] }
    ] },
    'youtube': { tint: ['#FF0000', '#FF7A59'], groups: [
      { main: ['lg-yt'], lay: 0, fl: ['i-search', 'i-captions', 'i-chart', 'i-play', 'i-image', 'i-users', 'i-pen', 'i-heart'] },
      { main: ['lg-yt'], lay: 1, fl: ['i-clapper', 'i-camera', 'i-captions', 'i-megaphone', 'i-chart', 'i-play', 'i-target', 'i-clapper'] }
    ] },
    'search': { tint: ['#4285F4', '#10A37F'], groups: [
      { main: ['lg-google', 'lg-chatgpt', 'lg-gemini'], lay: 0, fl: ['lg-claude', 'lg-pplx', 'lg-copilot', 'i-search', 'lg-chatgpt', 'lg-gemini', 'i-chart', 'lg-google'] },
      { main: ['lg-google', 'lg-chatgpt', 'lg-gemini'], lay: 2, fl: ['lg-pplx', 'lg-copilot', 'lg-claude', 'i-sparkle', 'lg-google', 'lg-chatgpt', 'i-target', 'lg-gemini'] }
    ] },
    'content': { tint: ['#E1458B', '#F59E0B'], groups: [
      { main: ['lg-palette'], lay: 0, fl: ['i-image', 'i-pen', 'i-slides', 'i-palette', 'i-heart', 'i-image', 'i-sparkle', 'i-pen'] },
      { main: ['lg-palette'], lay: 1, fl: ['i-pen', 'i-slides', 'i-captions', 'i-send', 'i-pen', 'i-mail', 'i-slides', 'i-check'] },
      { main: ['lg-palette'], lay: 2, fl: ['i-clapper', 'i-camera', 'i-play', 'i-captions', 'i-clapper', 'i-image', 'i-play', 'i-camera'] }
    ] },
    'website': { tint: ['#2B5CFF', '#7C5CFF'], groups: [
      { main: ['lg-browser'], lay: 0, fl: ['i-palette', 'i-mobile', 'i-pen', 'i-code', 'i-bolt', 'i-target', 'i-browser', 'i-sliders'] },
      { main: ['lg-browser'], lay: 1, fl: ['i-bolt', 'i-chart', 'i-target', 'i-mobile', 'i-sliders', 'i-code', 'i-check', 'i-pen'] }
    ] },
    'automation': { tint: ['#0E9F9A', '#2B5CFF'], groups: [
      { main: ['i-flow'], lay: 0, fl: ['i-chart', 'i-target', 'i-sliders', 'i-search', 'i-check', 'i-chart', 'i-gear', 'i-target'] },
      { main: ['i-flow'], lay: 1, fl: ['lg-wa', 'lg-mail', 'lg-bot', 'lg-crm', 'lg-wa', 'lg-mail', 'lg-bot', 'lg-crm'] },
      { main: ['i-flow'], lay: 2, fl: ['i-flow', 'i-gear', 'i-code', 'lg-crm', 'i-flow', 'i-bolt', 'lg-bot', 'i-gear'] }
    ] }
  };
  function bgHTML(c) {
    var d = BG[c.id]; if (!d) return '';
    var fl = ''; for (var k = 0; k < 8; k++) fl += '<span class="svc-fl" data-k="' + k + '"><svg class="ic"><use href="#i-check"/></svg></span>';
    return '<div class="svc-bg" aria-hidden="true" style="--t1:' + d.tint[0] + ';--t2:' + d.tint[1] + '"><span class="svc-glow g1"></span><span class="svc-glow g2"></span><div class="svc-main" data-main></div>' + fl + '</div>';
  }
  function ico(id) { return id.indexOf('lg-') === 0; }
  function applyBg(ci, first) {
    var c = C.categories[ci], d = BG[c.id]; if (!d) return;
    var g = d.groups[Math.min(state[ci].g, d.groups.length - 1)], L = LAY[g.lay];
    var sec = document.getElementById(c.id), bg = sec && sec.querySelector('.svc-bg'); if (!bg) return;
    var main = bg.querySelector('[data-main]');
    var mh = g.main.map(function (m, n) { return '<svg class="ic' + (ico(m) ? ' lg' : ' st') + '" style="--n:' + n + '"><use href="#' + m + '"/></svg>'; }).join('');
    if (first) { main.innerHTML = mh; main.className = 'svc-main n' + g.main.length; }
    else { main.classList.add('swap'); setTimeout(function () { main.innerHTML = mh; main.className = 'svc-main swap n' + g.main.length; void main.offsetWidth; main.classList.remove('swap'); }, 260); }
    bg.querySelectorAll('.svc-fl').forEach(function (el, k) {
      var id = g.fl[k], p = L[k];
      el.style.left = p[0] + '%'; el.style.top = p[1] + '%'; el.style.setProperty('--s', p[2] + 'px');
      function put() { el.className = 'svc-fl' + (ico(id) ? ' lg' : ' st'); el.querySelector('use').setAttribute('href', '#' + id); }
      if (first) put(); else { el.classList.add('out'); setTimeout(function () { put(); el.classList.add('out'); void el.offsetWidth; el.classList.remove('out'); }, 260 + k * 30); }
    });
  }

  // desktop: detail card beside the list. phones: directly under the opened card.
  function home(ci) {
    var col = root.querySelector('[data-side="' + ci + '"]').nextElementSibling;
    var box = root.querySelector('[data-detail="' + ci + '"]');
    if (box.parentNode !== col) col.appendChild(box);
  }
  function place(ci) {
    var s = state[ci], box = root.querySelector('[data-detail="' + ci + '"]');
    var heads = root.querySelectorAll('[data-acc="' + ci + '"] .acc-h');
    heads.forEach(function (h, i) { h.setAttribute('aria-expanded', phone.matches && s.open && i === s.i); });
    if (phone.matches) {
      box.hidden = !s.open;
      if (s.open && heads[s.i]) heads[s.i].parentNode.insertBefore(box, heads[s.i].nextSibling);
    } else { box.hidden = false; home(ci); }
  }

  // which group / service is open in each category
  var state = C.categories.map(function () { return { g: 0, i: 0, open: true }; });

  function sectionHTML(c, ci) {
    return '<section class="section svc-cat" id="' + c.id + '" aria-label="' + esc(c.name) + ' services and prices" data-anim>' + bgHTML(c) +
      '<div class="wrap">' +
        '<div class="svc-bar"><h2>Choose a service</h2>' + /* HIDDEN PRICES: P.currencySwitch() + */ '</div>' +
        '<div class="grp-tabs" role="tablist" aria-label="' + esc(c.name) + ' groups">' +
          c.groups.map(function (g, gi) {
            return '<button type="button" role="tab" data-c="' + ci + '" data-g="' + gi + '" aria-selected="' + (gi === 0) + '">' + esc(g.name) + '</button>';
          }).join('') +
        '</div>' +
        '<p class="grp-desc" data-desc="' + ci + '"></p>' +
        '<div class="svc-acc" data-acc="' + ci + '"></div>' +
        '<div class="explorer">' +
          '<div class="svc-side" data-side="' + ci + '" aria-label="Services"></div>' +
          '<div class="svc-col">' +
            '<article class="panel svc-detail" data-detail="' + ci + '" aria-live="polite"></article>' +
          '</div>' +
        '</div>' +
        (c.id === 'search' ? searchExtras() : '') +
        /* HIDDEN PRICES: '<p class="legal-note">Indicative starting fees. Final scope and prices are confirmed before work begins. Ad spend and external tools are separate where applicable.</p>' + */
      '</div>' +
    '</section>';
  }

  function searchExtras() {
    return '<div class="trio-cards">' +
      '<div class="panel"><h3>Three ways people find answers today</h3><p>SEO helps people find your website. AEO helps search systems extract direct answers. GEO helps AI tools understand and reference your content.</p>' +
      '<a class="link" href="resources.html#articles">Learn the difference ' + I('arrow') + '</a></div>' +
      '<div class="panel"><h3>How visible is your business online?</h3><p>Let our team find out for you.</p>' +
      '<div class="actions"><button class="btn btn-accent" data-audit>Get My Free Audit</button></div></div>' +
    '</div>' +
    '<div class="g-explainer"><button type="button" class="g-vid g-vid-wide" data-open="video" data-video-key="seo" data-video-title="SEO, AEO &amp; GEO &mdash; What\'s the Difference?" aria-label="Play the video: SEO, AEO and GEO, what\'s the difference?"><span class="g-vid-art" aria-hidden="true"><span class="gv-card c1"><svg class="ic"><use href="#lg-google"/></svg><i></i><i></i></span><span class="gv-card c2"><svg class="ic"><use href="#lg-chatgpt"/></svg><i></i><i></i></span><span class="gv-card c3"><svg class="ic"><use href="#lg-gemini"/></svg><i></i><i></i></span></span><span class="g-play" aria-hidden="true"><svg class="ic"><use href="#i-play"/></svg></span></button>' +
    '<div class="g-explainer-txt"><span class="label">Short video</span><h3>SEO, AEO &amp; GEO &mdash; What\'s the Difference?</h3><p>A quick explanation of how people find businesses today, in plain words.</p></div></div>';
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
        '<span>' + esc(it.name) + (isRec(c, it) ? '<em class="rec">' + I('star') + 'Recommended</em>' : '') + '</span>' + /* HIDDEN PRICES: '<small>' + esc(price(it)) + '</small>' + */ '</button>';
    }).join('');
    var acc = root.querySelector('[data-acc="' + ci + '"]');
    home(ci);   // keep the detail card safe while the accordion is rebuilt
    acc.innerHTML = g.items.map(function (it, i) {
      return '<button type="button" class="acc-h" data-c="' + ci + '" data-a="' + i + '" aria-expanded="false">' +
        '<span class="acc-n">' + esc(it.name) + (isRec(c, it) ? '<em class="rec">' + I('star') + 'Recommended</em>' : '') + '</span>' +
        /* HIDDEN PRICES: '<span class="acc-p"><b>' + esc(price(it)) + '</b><small>' + esc(UNITS[it.unit] || it.unit) + '</small></span>' + */ I('chevron') + '</button>';
    }).join('');
    renderDetail(ci);
    place(ci);
    applyBg(ci, !bgDone[ci]); bgDone[ci] = true;
  }
  var bgDone = {};

  function renderDetail(ci) {
    var c = C.categories[ci], s = state[ci], g = c.groups[s.g], it = g.items[s.i];
    var interest = it.name + ' (' + c.name + ')';
    var box = root.querySelector('[data-detail="' + ci + '"]');
    box.innerHTML =
      '<div class="svc-top">' +
        '<div><span class="chip">' + esc(g.name) + '</span>' + (isRec(c, it) ? '<span class="chip chip-rec">' + I('star') + 'Recommended starting point</span>' : '') + '<h3>' + esc(it.name) + '</h3><p>' + esc(it.desc) + '</p></div>' +
        /* HIDDEN PRICES: '<div class="pricebox"><div class="small">Proposed starting fee</div><div class="price">' + esc(price(it)) + '</div><div class="small">' + esc(UNITS[it.unit] || it.unit) + '</div></div>' + */
      '</div>' +
      '<div class="svc-facts">' +
        '<div><h4>What’s included</h4><ul class="checklist">' + it.includes.map(function (x) { return '<li>' + I('check') + '<span>' + esc(x.charAt(0).toUpperCase() + x.slice(1)) + '</span></li>'; }).join('') + '</ul></div>' +
        '<div><h4>How a business could use it</h4><p>' + esc(it.example) + '</p>' +
          '<h4>How we measure success</h4><p>' + esc(it.measure) + '</p>' +
          '<h4>Duration / billing</h4><p>' + billing(it) + '</p></div>' +
      '</div>' +
      '<div class="excl">' + I('ban') + '<span><strong>Not included:</strong> ' + esc(it.excludes) + '.</span></div>' +
      '<div class="actions">' +
        '<button class="btn" data-open="consult" data-interest="' + esc(interest) + '">Book a Call</button>' +
        '<button class="btn btn-out" data-open="trial" data-interest="' + esc(interest) + '">Request Free Trial</button>' +
        '<a class="link" href="pricing.html#custom">Build a custom plan ' + I('arrow') + '</a>' +
      '</div>';
    // replay the small fade-in
    box.classList.remove('svc-detail'); void box.offsetWidth; box.classList.add('svc-detail');
  }

  /* ---------- Direct links: page.html#service-name ---------- */
  function slug(t) { return String(t).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var cat = C.categories[CI], seen = {}, links = [];
  cat.groups.forEach(function (g) { g.items.forEach(function (it) { var k = slug(it.name); seen[k] = (seen[k] || 0) + 1; }); });
  cat.groups.forEach(function (g, gi) {
    g.items.forEach(function (it, ii) {
      var k = slug(it.name);
      links.push({ g: gi, i: ii, slug: seen[k] > 1 ? slug(g.name + ' ' + it.name) : k });
    });
  });
  function setHash() {
    var s = state[CI], l = links.filter(function (x) { return x.g === s.g && x.i === s.i; })[0];
    if (l && history.replaceState) history.replaceState(null, '', '#' + l.slug);
  }
  function stickyHeight() { var h = document.querySelector('.siteheader'), n = document.querySelector('.subnav'); return (h ? h.offsetHeight : 0) + (n ? n.offsetHeight : 0) + 12; }
  function showFrom(el) { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - stickyHeight(), behavior: 'smooth' }); }

  var wanted = links.filter(function (x) { return x.slug === location.hash.slice(1); })[0];
  if (wanted) { state[CI].g = wanted.g; state[CI].i = wanted.i; }

  root.innerHTML = sectionHTML(cat, CI);
  renderGroup(CI);
  P.syncCurrency();

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-c]');
    if (!b) return;
    var s = state[CI];
    if (b.hasAttribute('data-g')) { state[CI] = { g: Number(b.getAttribute('data-g')), i: 0, open: true }; renderGroup(CI); setHash(); }
    else if (b.hasAttribute('data-i')) {
      s.i = Number(b.getAttribute('data-i')); s.open = true;
      root.querySelectorAll('[data-side="' + CI + '"] button').forEach(function (x) {
        if (Number(x.getAttribute('data-i')) === s.i) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current');
      });
      renderDetail(CI); setHash();
    } else if (b.hasAttribute('data-a')) {
      var n = Number(b.getAttribute('data-a'));
      s.open = !(s.open && s.i === n);       // tapping the open card closes it; opening one closes the other
      s.i = n;
      root.querySelectorAll('[data-side="' + CI + '"] button').forEach(function (x) {
        if (Number(x.getAttribute('data-i')) === n) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current');
      });
      renderDetail(CI); place(CI);
      if (s.open) { setHash(); showFrom(b); }
    }
  });
  document.addEventListener('pd:currency', function () { renderGroup(CI); });
  var onSize = function () { if (!phone.matches) state[CI].open = true; place(CI); };
  if (phone.addEventListener) phone.addEventListener('change', onSize); else phone.addListener(onSize);

  // a direct link: bring the chosen service into view once the page is built
  if (wanted) window.addEventListener('load', function () {
    var el = phone.matches ? root.querySelector('[data-a="' + wanted.i + '"]') : root.querySelector('.explorer');
    if (el) setTimeout(function () { showFrom(el); }, 60);
  });
})();
