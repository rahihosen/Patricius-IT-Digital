/* ============================================================
   PHASE 2 LAYER (all pages, loaded last)
   1. Branded inline dropdowns (replace the system pop-up list)
   2. Home: floating header, hero service panel, highlight cards
   3. Home: growth stages as accordions on phones
   4. Home: four featured services (config.js featuredServices)
   5. Featured projects (portfolio.js PROJECTS) + project page
   6. Home: Back to Top
   ============================================================ */
(function () {
  'use strict';
  var P = window.PD, S = window.SITE || {};
  if (!P) return;
  var $ = P.$, $$ = P.$$, esc = P.esc, I = P.icon;
  var page = document.body.getAttribute('data-nav');
  var home = page === 'home';
  var phone = window.matchMedia('(max-width:780px)');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onChange(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else mq.addListener(fn); }
  function headerSpace() {
    var h = $('.siteheader'), n = $('.subnav');
    return (h ? h.offsetHeight : 0) + (n ? n.offsetHeight : 0) + 10;
  }

  /* ---------- 1. Dropdowns ---------- */
  var uid = 0;
  function enhance(sel) {
    if (sel.getAttribute('data-dd') || sel.multiple) return;
    sel.setAttribute('data-dd', '1');
    var n = ++uid;
    var wrap = document.createElement('div'); wrap.className = 'dd';
    sel.parentNode.insertBefore(wrap, sel);
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'field dd-btn'; btn.id = 'dd-btn-' + n;
    btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'dd-list-' + n);
    btn.innerHTML = '<span class="dd-val" id="dd-val-' + n + '"></span>' + I('chevron');
    var list = document.createElement('ul');
    list.className = 'dd-list'; list.id = 'dd-list-' + n; list.setAttribute('role', 'listbox'); list.hidden = true;
    wrap.appendChild(btn); wrap.appendChild(list); wrap.appendChild(sel);
    sel.className += ' dd-native'; sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');

    // name the control from its <label> (or aria-label), plus the chosen value
    var label = sel.id ? document.querySelector('label[for="' + sel.id + '"]') : null;
    if (label) {
      if (!label.id) label.id = 'dd-label-' + n;
      btn.setAttribute('aria-labelledby', label.id + ' dd-val-' + n);
      list.setAttribute('aria-labelledby', label.id);
      label.addEventListener('click', function (e) { e.preventDefault(); btn.focus(); });
    } else if (sel.getAttribute('aria-label')) {
      btn.setAttribute('aria-label', sel.getAttribute('aria-label'));
      list.setAttribute('aria-label', sel.getAttribute('aria-label'));
    }

    function text() {
      var o = sel.options[sel.selectedIndex];
      $('.dd-val', btn).textContent = o ? o.text : '';
      btn.classList.toggle('is-blank', !sel.value);
      if (!label && sel.getAttribute('aria-label')) btn.setAttribute('aria-label', sel.getAttribute('aria-label') + ': ' + (o ? o.text : ''));
    }
    function options() { return $$('[role="option"]', list); }
    function build() {
      list.innerHTML = Array.prototype.map.call(sel.options, function (o, i) {
        if (!o.value) return '';          // the "Select ..." placeholder is not a choice
        return '<li role="option" tabindex="-1" data-i="' + i + '" aria-selected="' + (i === sel.selectedIndex) + '">' + esc(o.text) + I('check') + '</li>';
      }).join('');
    }
    function open() {
      $$('.dd.open').forEach(function (w) { if (w !== wrap && w.ddClose) w.ddClose(); });
      build(); list.hidden = false; wrap.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
      var cur = $('[aria-selected="true"]', list) || options()[0];
      if (cur) cur.focus({ preventScroll: true });
      list.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    }
    function close(refocus) {
      list.hidden = true; wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus({ preventScroll: true });
    }
    wrap.ddClose = close;
    function choose(li) {
      sel.selectedIndex = Number(li.getAttribute('data-i'));
      sel.dispatchEvent(new Event('input', { bubbles: true }));
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      text(); close(true);
    }
    btn.addEventListener('click', function () { if (list.hidden) open(); else close(true); });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); }
    });
    list.addEventListener('click', function (e) { var li = e.target.closest('[role="option"]'); if (li) choose(li); });
    list.addEventListener('keydown', function (e) {
      var all = options(), i = all.indexOf(document.activeElement), to = null;
      if (e.key === 'ArrowDown') to = all[Math.min(all.length - 1, i + 1)];
      else if (e.key === 'ArrowUp') to = all[Math.max(0, i - 1)];
      else if (e.key === 'Home') to = all[0];
      else if (e.key === 'End') to = all[all.length - 1];
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) choose(all[i]); return; }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); return; }
      else if (e.key === 'Tab') { close(true); return; }
      else if (e.key.length === 1) {
        var k = e.key.toLowerCase();
        to = all.slice(i + 1).concat(all).filter(function (li) { return li.textContent.trim().toLowerCase().indexOf(k) === 0; })[0];
      }
      if (to) { e.preventDefault(); to.focus(); }
    });
    sel.addEventListener('change', text);
    if (sel.form) sel.form.addEventListener('reset', function () { setTimeout(text, 0); });
    text();
  }
  function enhanceAll() { $$('select:not([data-dd])').forEach(enhance); }
  document.addEventListener('click', function (e) { $$('.dd.open').forEach(function (w) { if (!w.contains(e.target)) w.ddClose(); }); });
  enhanceAll();
  if (window.MutationObserver) new MutationObserver(enhanceAll).observe(document.body, { childList: true, subtree: true });

  // service pages: keep the current page's pill visible in the scrolling bar (phones)
  var row = $('.subnav.static .wrap'), cur = row && $('a.active', row);
  if (cur) row.scrollLeft += cur.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - cur.offsetWidth) / 2;

  /* ---------- 2. Home: header, hero panel, highlight cards ---------- */
  if (home) (function () {
    var head = $('.siteheader');
    function solid() { head.classList.toggle('solid', window.scrollY > 24); }
    window.addEventListener('scroll', solid, { passive: true });
    solid();

    var form = $('#helpForm');
    if (form) {
      form.addEventListener('change', function (e) {
        var box = e.target;
        if (!box.checked) return;
        $$('input[name="svc"]', form).forEach(function (o) {
          if (o !== box && (box.hasAttribute('data-unsure') || o.hasAttribute('data-unsure'))) o.checked = false;
        });
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var picked = $$('input[name="svc"]:checked', form).map(function (x) { return x.value; });
        P.requestForm('consult', picked.length ? { interest: 'Help with: ' + picked.join(', ') } : null);
      });
    }

    // a highlight card opens the matching growth stage
    $$('.hc[data-stage]').forEach(function (a) {
      a.addEventListener('click', function () {
        var tab = document.getElementById('gs-tab-' + a.getAttribute('data-stage'));
        if (tab) tab.click();
      });
    });
  })();

  /* ---------- 3. Growth stages: accordion on phones ---------- */
  var picker = $('#stagePicker');
  if (picker) (function () {
    var nav = $('.gs-nav', picker), tabs = $$('[role="tab"]', nav);
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    var state = function () {
      tabs.forEach(function (t) {
        if (phone.matches) t.setAttribute('aria-expanded', t.getAttribute('aria-selected') === 'true');
        else t.removeAttribute('aria-expanded');
      });
    };
    function arrange() {
      picker.classList.toggle('acc', phone.matches);
      panels.forEach(function (p, i) {
        if (phone.matches) nav.insertBefore(p, tabs[i].nextSibling);
        else picker.appendChild(p);
      });
      state();
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function (e) {
        state();
        // bring the opened stage to the top (the one above it has just collapsed)
        if (phone.matches && e.isTrusted) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - headerSpace(), behavior: reduced ? 'auto' : 'smooth' });
      });
    });
    onChange(phone, arrange);
    arrange();
  })();

  /* ---------- 4. Featured services ---------- */
  var CARD = {
    'search': ['SEO, AEO & GEO', 'Get found wherever your customers search.', 'seo-aeo-geo.html',
      '<div class="bx-vis gv gv-search"><div class="gv-q"><svg class="ic"><use href="#lg-google"/></svg><span>your business</span></div><div class="gv-ai"><span class="gv-ai-logos"><svg class="ic"><use href="#lg-chatgpt"/></svg><svg class="ic"><use href="#lg-gemini"/></svg><svg class="ic"><use href="#lg-pplx"/></svg></span><p>AI answers</p></div></div>'],
    'social': ['Social Media Marketing', 'Turn everyday scrolling into business opportunities.', 'social-media-marketing.html',
      '<div class="bx-vis gv gv-social"><span class="gv-post p1"><svg class="ic"><use href="#lg-fb"/></svg><i></i><i></i></span><span class="gv-post p2"><svg class="ic"><use href="#lg-ig"/></svg><i></i><i></i></span><span class="gv-post p3"><svg class="ic"><use href="#lg-in"/></svg><i></i><i></i></span></div>'],
    'google-ads': ['Google Ads', 'Reach people already looking for what you sell.', 'google-ads.html',
      '<div class="bx-vis gv gv-ads"><div class="gv-ad"><span class="gv-ad-h"><svg class="ic"><use href="#lg-gads"/></svg><small>Sponsored</small></span><b>Your business</b><span class="gv-ad-s">Get a quote today</span></div><div class="gv-bids"><div><i style="--w:88%"></i></div><div><i style="--w:60%"></i></div></div></div>'],
    'content': ['Content & Creative', 'Give people a reason to remember your brand.', 'content-creative-production.html',
      '<div class="bx-vis gv gv-content"><span class="gv-tile k1"><svg class="ic"><use href="#i-palette"/></svg></span><span class="gv-tile k2"><svg class="ic"><use href="#i-camera"/></svg></span><span class="gv-tile k3"><svg class="ic"><use href="#i-pen"/></svg></span><span class="gv-tile k4"><svg class="ic"><use href="#i-clapper"/></svg></span></div>'],
    'youtube': ['YouTube Marketing', 'Show your story in video and build trust.', 'youtube-marketing.html',
      '<div class="bx-vis gv gv-yt"><span class="gv-thumb t1"><span class="pl"><svg class="ic"><use href="#i-play"/></svg></span></span><span class="gv-thumb t2"><span class="pl"><svg class="ic"><use href="#i-play"/></svg></span></span><svg class="gv-ytlogo ic"><use href="#lg-yt"/></svg></div>'],
    'website': ['Website & Conversion', 'Turn more visitors into inquiries and customers.', 'website-conversion-optimization.html',
      '<div class="bx-vis gv gv-web"><span class="gv-site"><span class="gv-bar"><i></i><i></i><i></i></span><span class="gv-hero"></span><span class="gv-row"><i></i><i></i><i></i></span></span></div>'],
    'automation': ['Marketing & AI Automation', 'Follow up every inquiry without the repetitive work.', 'marketing-ai-automation.html',
      '<div class="bx-vis gv gv-auto"><span class="gv-node"><svg class="ic"><use href="#lg-bot"/></svg></span><i class="gv-link"></i><span class="gv-node"><svg class="ic"><use href="#lg-mail"/></svg></span><i class="gv-link"></i><span class="gv-node"><svg class="ic"><use href="#lg-wa"/></svg></span></div>']
  };
  var featured = $('#featured');
  if (featured) {
    var ids = (S.featuredServices || []).filter(function (id) { return CARD[id]; });
    if (!ids.length) ids = ['search', 'social', 'google-ads', 'content'];
    featured.innerHTML = ids.map(function (id) {
      var c = CARD[id];
      return '<a class="fs fs-' + id + '" href="' + c[2] + '" data-page><span class="fs-vis" aria-hidden="true">' + c[3] + '</span>' +
        '<span class="fs-txt"><h3>' + esc(c[0]) + '</h3><p>' + esc(c[1]) + '</p><span class="fs-go">Explore ' + I('arrow') + '</span></span></a>';
    }).join('');
  }

  /* ---------- 5. Featured projects ---------- */
  var projects = (window.PROJECTS || []).filter(function (x) { return x && x.id && x.name; });
  function tile(m, i) {
    var img = m.image ? '<img src="' + esc(m.image) + '" alt="' + esc(m.alt || m.title) + '" loading="lazy">' : '';
    var play = m.video ? '<span class="gi-play" aria-hidden="true">' + I('play') + '</span>' : '';
    return '<button type="button" class="g-item" style="--n:' + i + '" data-i="' + i + '" aria-label="' + esc((m.video ? 'Play: ' : 'View: ') + m.title) + '">' + img + play +
      '<span class="gi-cap"><b>' + esc(m.title) + '</b>' + (m.category ? '<small>' + esc(m.category) + '</small>' : '') + '</span></button>';
  }
  function media(p) { return (p.media || []).filter(function (m) { return m && m.title && (m.image || m.video); }); }
  function viewer(box, list) {
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.g-item');
      if (b && window.PDWork) window.PDWork.open(list[Number(b.getAttribute('data-i'))]);
    });
  }
  var slot = $('#featuredProject');
  if (slot && projects.length) {
    slot.innerHTML = projects.map(function (p) {
      var list = media(p);
      return '<article class="fp" data-p="' + esc(p.id) + '"><div class="fp-text"><span class="fp-k">Featured project</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.intro || '') + '</p>' +
        '<a class="btn btn-accent" href="' + esc(p.url) + '" data-page>Explore This Project ' + I('arrow') + '</a></div>' +
        (list.length ? '<div class="fp-media">' + list.slice(0, 4).map(tile).join('') + '</div>'
          : '<a class="fp-mark" href="' + esc(p.url) + '" data-page tabindex="-1" aria-hidden="true"><i></i><i></i><b>' + esc(p.name) + '</b></a>') +
        '</article>';
    }).join('');
    $$('.fp', slot).forEach(function (el) {
      var p = projects.filter(function (x) { return x.id === el.getAttribute('data-p'); })[0];
      if (p) viewer(el, media(p));
    });
  }
  // the project page: show only the parts that have real material
  var id = document.body.getAttribute('data-project');
  if (id) {
    var p = projects.filter(function (x) { return x.id === id; })[0] || {};
    [['objective', p.objective], ['approach', p.approach]].forEach(function (pair) {
      var sec = document.getElementById('pj-' + pair[0]);
      if (sec && pair[1]) { $('[data-text]', sec).textContent = pair[1]; sec.hidden = false; }
    });
    var all = media(p);
    [['gallery', all.filter(function (m) { return !m.video; })], ['videos', all.filter(function (m) { return m.video; })]].forEach(function (pair) {
      var sec = document.getElementById('pj-' + pair[0]);
      if (!sec || !pair[1].length) return;
      var box = $('.g-gallery', sec);
      box.innerHTML = pair[1].map(tile).join('');
      viewer(box, pair[1]);
      sec.hidden = false;
    });
  }

  /* ---------- 6. Back to Top (home) ---------- */
  if (home) (function () {
    var up = document.createElement('button');
    up.type = 'button'; up.className = 'to-up'; up.setAttribute('aria-label', 'Back to top');
    up.innerHTML = I('arrow');
    document.body.appendChild(up);
    var on = false;
    function check() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (!on && max > 0 && window.scrollY >= max * 0.5) on = true;
      else if (on && window.scrollY < window.innerHeight * 0.5) on = false;
      up.classList.toggle('show', on);
    }
    window.addEventListener('scroll', check, { passive: true });
    up.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });
    check();
  })();
})();
