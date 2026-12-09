/* ============================================================
   GUIDELINE SCRIPT (all pages, loaded after main.js)
   1. Scroll reveals + "only animate while visible"
   2. Home hero: muted preview video after 3 seconds
   3. Portfolio gallery (Home "Our work", Our Work page)
   4. 90-day process: scroll-driven colour change and points
   5. Pop-up (30 seconds or 50% scroll, once per visit)
   6. Free SEO audit (validation, scan, report, lead capture)
   ============================================================ */
(function () {
  'use strict';
  var P = window.PD, S = window.SITE || {};
  if (!P) return;
  var $ = P.$, $$ = P.$$, esc = P.esc, I = P.icon;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dlg = $('#dlg');
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  /* ---------- 1. Reveals + animation gating ---------- */
  var hasIO = 'IntersectionObserver' in window;
  if (hasIO) {
    var rv = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('rv-in'); rv.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (el) { rv.observe(el); });
    var an = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('is-in', e.isIntersecting); });
    }, { rootMargin: '120px 0px' });
    $$('[data-anim]').forEach(function (el) { an.observe(el); });
  } else {
    $$('.rv').forEach(function (el) { el.classList.add('rv-in'); });
    $$('[data-anim]').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 2a. Hero card: the introduction video starts by itself (muted, looping, no controls) ---------- */
  (function () {
    var card = $('.g-vid[data-video-key="intro"]'), u = S.introVideoUrl || '';
    if (!card || !u || reduced) return;
    var art = card.querySelector('.g-vid-art'), el;
    if (/\.(mp4|webm|ogg)(\?|$)/i.test(u)) {
      el = document.createElement('video'); el.muted = true; el.loop = true; el.playsInline = true; el.setAttribute('muted', ''); el.src = u;
      el.addEventListener('playing', function () { show(); }, { once: true });
      var p = el.play(); if (p && p.catch) p.catch(function () {});
    } else if (/\.html?(\?|$)/i.test(u)) {      // the built-in animated introduction
      el = document.createElement('iframe'); el.tabIndex = -1; el.setAttribute('aria-hidden', 'true'); el.title = '';
      el.src = u + (u.indexOf('?') === -1 ? '?' : '&') + 'ui=0';
      el.addEventListener('load', function () { show(); });
    } else return;                                // YouTube/Vimeo links: keep the poster, a click plays it with sound
    el.className = 'gv-live';
    function show() { card.classList.add('live'); }
    art.appendChild(el);
    // pause the small preview while the full video is open
    document.addEventListener('click', function (e) { if (e.target.closest('[data-open="video"]') && el.pause) el.pause(); });
    if (dlg) dlg.addEventListener('close', function () { if (el.play) { var p2 = el.play(); if (p2 && p2.catch) p2.catch(function () {}); } });
  })();

  /* ---------- 2. Hero preview video ---------- */
  var hv = $('#heroVideo');
  if (hv && S.introVideoPreview && !reduced) {
    setTimeout(function () {
      if (/\.html?(\?|$)/i.test(S.introVideoPreview)) {   // a web-page preview (e.g. the demo) instead of an .mp4
        var fr = document.createElement('iframe'); fr.id = 'heroVideo'; fr.tabIndex = -1; fr.setAttribute('aria-hidden', 'true'); fr.style.border = '0'; fr.style.pointerEvents = 'none';
        fr.src = S.introVideoPreview; fr.addEventListener('load', function () { fr.classList.add('on'); }); hv.replaceWith(fr); hv = fr; return;
      }
      hv.src = S.introVideoPreview;
      hv.addEventListener('playing', function () { hv.classList.add('on'); }, { once: true });
      var p = hv.play(); if (p && p.catch) p.catch(function () {});
    }, 3000);
    // pause the background while the full video is open
    document.addEventListener('click', function (e) { if (e.target.closest('[data-open="video"]') && hv.pause) hv.pause(); });
    if (dlg) dlg.addEventListener('close', function () { if (hv.play && hv.classList.contains('on')) { var p = hv.play(); if (p && p.catch) p.catch(function () {}); } });
  }

  /* ---------- 3. Portfolio gallery ---------- */
  function items() {
    return (window.PORTFOLIO || []).filter(function (x) { return x && x.title && (x.image || x.video); });
  }
  function itemHTML(x, i) {
    var cap = '<span class="gi-cap"><b>' + esc(x.title) + '</b><small>' + esc([x.category, x.client].filter(Boolean).join(' · ')) + '</small></span>';
    var img = x.image ? '<img src="' + esc(x.image) + '" alt="' + esc(x.alt || x.title) + '" loading="lazy">' : '';
    var play = x.video ? '<span class="gi-play" aria-hidden="true">' + I('play') + '</span>' : '';
    return '<button type="button" class="g-item" data-i="' + i + '" aria-label="' + esc((x.video ? 'Play: ' : 'View: ') + x.title) + '">' + img + play + cap + '</button>';
  }
  function open(x) {
    var body = '<span class="label">' + esc(x.category || 'Our work') + '</span><h2 id="dlgTitle">' + esc(x.title) + '</h2>';
    if (x.video && /\.(mp4|webm|ogg)(\?|$)/i.test(x.video)) body += '<div class="vid-frame"><video src="' + esc(x.video) + '" controls autoplay playsinline style="position:absolute;inset:0;width:100%;height:100%;background:#000"></video></div>';
    else if (x.video) body += '<div class="vid-frame"><iframe src="' + esc(x.video + (x.video.indexOf('?') === -1 ? '?' : '&') + 'autoplay=1') + '" title="' + esc(x.title) + '" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
    else body += '<img src="' + esc(x.image) + '" alt="' + esc(x.alt || x.title) + '" style="width:100%;border-radius:14px;margin-top:14px">';
    P.openDialog(body, true);
  }
  /* box: gallery element. opts: { limit, empty, more } = elements for the empty message and "Show more" button */
  function renderWork(box, opts) {
    opts = opts || {};
    var list = items();
    if (!box) return;
    if (!list.length) { box.hidden = true; if (opts.empty) opts.empty.hidden = false; if (opts.more) opts.more.hidden = true; return; }
    box.hidden = false; if (opts.empty) opts.empty.hidden = true;
    box.innerHTML = list.map(itemHTML).join('');
    var limit = opts.limit || 0, kids = $$('.g-item', box);
    if (limit && kids.length > limit && opts.more) {
      kids.forEach(function (k, n) { if (n >= limit) k.hidden = true; });
      opts.more.hidden = false;
      opts.more.onclick = function () { kids.forEach(function (k) { k.hidden = false; }); opts.more.hidden = true; };
    } else if (opts.more) opts.more.hidden = true;
    box.onclick = function (e) {
      var b = e.target.closest('.g-item'); if (!b) return;
      open(list[Number(b.getAttribute('data-i'))]);
    };
  }
  window.PDWork = { render: renderWork, items: items };
  var wb = $('#workBg');
  if (wb && S.teamPhoto) { wb.style.backgroundImage = 'url("' + S.teamPhoto + '")'; }
  var sb = $('#svcBg');
  if (sb && S.teamPhoto) { sb.style.backgroundImage = 'url("' + S.teamPhoto + '")'; sb.classList.add('on'); }
  var pw = $('#pageWork');
  if (pw) renderWork(pw, { limit: 9, empty: $('#pageWorkEmpty'), more: $('#pageWorkMore') });
  var hw = $('#homeWork');
  if (hw) renderWork(hw, { limit: Number(hw.getAttribute('data-limit')) || 6, empty: $('#homeWorkEmpty'), more: $('#homeWorkMore') });

  /* ---------- 4. 90-day process ---------- */
  var how = $('#how');
  if (how && $('.g-phase', how)) (function () {
    var track = $('#howTrack'), stage = $('.g-how-stage', how), phases = $$('.g-phase', how), pts = $$('.g-pts li', how);
    var pinMQ = window.matchMedia('(min-width:992px) and (min-height:800px)');
    function tone(p) {
      how.style.setProperty('--o1', (1 - smooth(0.26, 0.42, p)).toFixed(3));
      how.style.setProperty('--o2', (smooth(0.26, 0.42, p) * (1 - smooth(0.6, 0.76, p))).toFixed(3));
      how.style.setProperty('--o3', smooth(0.6, 0.76, p).toFixed(3));
    }
    function showAll() { phases.forEach(function (x) { x.classList.add('on'); }); pts.forEach(function (x) { x.classList.add('on'); }); }
    if (reduced) { tone(0); showAll(); return; }
    how.classList.add('js');
    var pinned = false, tick = false;
    function applyMode() { pinned = pinMQ.matches; how.classList.toggle('pin', pinned); update(); }
    function update() {
      tick = false;
      if (!pinned) return;
      var r = track.getBoundingClientRect();
      var top = (parseFloat(getComputedStyle(stage).top) || 0);
      var travel = Math.max(1, track.offsetHeight - stage.offsetHeight);
      var p = clamp((top - r.top) / travel, 0, 1);
      how.style.setProperty('--p', p.toFixed(4));
      tone(p);
      var cur = -1;
      pts.forEach(function (li, n) {
        var on = p >= 0.07 + n * 0.095;
        li.classList.toggle('on', on);
        if (on) cur = Math.floor(n / 3);
      });
      phases.forEach(function (ph, n) { ph.classList.toggle('on', pts[n * 3].classList.contains('on')); ph.classList.toggle('cur', n === cur); });
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    if (pinMQ.addEventListener) pinMQ.addEventListener('change', applyMode); else pinMQ.addListener(applyMode);
    // stacked layout: reveal each point as it is reached, and change the colour with the stage in view
    if (hasIO) {
      var io = new IntersectionObserver(function (es) {
        if (pinned) return;
        es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('on'); });
      }, { rootMargin: '0px 0px -14% 0px', threshold: 0.4 });
      pts.forEach(function (li) { io.observe(li); });
      var io2 = new IntersectionObserver(function (es) {
        if (pinned) return;
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var n = phases.indexOf(e.target);
          e.target.classList.add('on');
          phases.forEach(function (ph, k) { ph.classList.toggle('cur', k === n); });
          how.style.setProperty('--o1', n === 0 ? 1 : 0); how.style.setProperty('--o2', n === 1 ? 1 : 0); how.style.setProperty('--o3', n === 2 ? 1 : 0);
          how.style.setProperty('--p', (n / 2).toFixed(2));
        });
      }, { rootMargin: '-35% 0px -45% 0px' });
      phases.forEach(function (ph) { io2.observe(ph); });
    } else showAll();
    applyMode();
  })();

  /* ---------- 5. Pop-up ---------- */
  var PO = S.popup || {};
  if (PO.enabled && document.body.getAttribute('data-nav') !== 'contact') (function () {
    var KEY = 'gPopSeen', shown = false;
    try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
    var box = document.createElement('div');
    box.className = 'g-pop'; box.hidden = true;
    box.innerHTML =
      '<div class="g-pop-card" role="dialog" aria-modal="true" aria-labelledby="gPopT">' +
        '<span class="g-pop-orb a" aria-hidden="true"></span><span class="g-pop-orb b" aria-hidden="true"></span>' +
        '<button type="button" class="g-pop-x" aria-label="Close">&times;</button>' +
        '<span class="g-pop-tag">LET’S TALK GROWTH</span>' +
        '<h2 id="gPopT">Great product. <em>Not enough sales?</em></h2>' +
        '<p>Your business deserves to be seen. Let’s find out what’s holding your growth back.</p>' +
        '<button type="button" class="btn btn-accent btn-lg g-pop-go">Let’s Fix That ' + I('arrow') + '</button>' +
        '<small>Free consultation. No commitment.</small>' +
      '</div>';
    document.body.appendChild(box);
    var last = null;
    function close() { box.classList.remove('in'); setTimeout(function () { box.hidden = true; }, 300); document.removeEventListener('keydown', onKey); if (last && last.focus) last.focus(); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    function show() {
      if (shown) return;
      if (dlg && dlg.open) { setTimeout(show, 5000); return; }
      shown = true;
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      last = document.activeElement;
      box.hidden = false; void box.offsetWidth; box.classList.add('in');
      $('.g-pop-go', box).focus();
      document.addEventListener('keydown', onKey);
    }
    $('.g-pop-x', box).addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    $('.g-pop-go', box).addEventListener('click', function () { last = null; close(); P.requestForm('consult', { interest: 'Pop-up: Let’s Talk Growth' }); });
    setTimeout(show, (PO.delaySeconds || 30) * 1000);
    var pct = (PO.scrollPercent || 50) / 100;
    window.addEventListener('scroll', function f() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= pct) { window.removeEventListener('scroll', f); show(); }
    }, { passive: true });
  })();

  /* ---------- 6. Free SEO audit ---------- */
  var A = S.audit || {};
  function normalise(raw) {
    var v = String(raw || '').trim();
    if (!v) return { err: 'Enter your website address, like yourwebsite.com' };
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
    var u;
    try { u = new URL(v); } catch (e) { return { err: 'That does not look like a website address. Try yourwebsite.com' }; }
    var h = u.hostname.toLowerCase();
    var priv = h === 'localhost' || /\.(local|internal|localhost|test|example|invalid)$/.test(h) || !/\./.test(h) ||
      /^(\d{1,3}\.){3}\d{1,3}$/.test(h) || h.indexOf(':') !== -1 || h.charAt(0) === '[';
    if (priv) return { err: 'Please enter a public website address (not localhost or an IP address).' };
    if (u.username || u.password) return { err: 'Please enter the address without a username or password.' };
    return { url: u.origin + (u.pathname === '/' ? '/' : u.pathname) + u.search };
  }
  function scoreRing(label, val) {
    var n = (val === null || val === undefined) ? null : Math.round(val);
    var cls = n === null ? 'na' : n >= 90 ? 'good' : n >= 50 ? 'mid' : 'bad';
    return '<div class="au-score ' + cls + '" style="--v:' + (n === null ? 0 : n) + '"><span class="au-ring"><b>' + (n === null ? '–' : n) + '</b></span><small>' + esc(label) + '</small></div>';
  }
  function rows(list) {
    if (!list || !list.length) return '<p class="au-none">Not tested.</p>';
    return '<ul class="au-rows">' + list.map(function (r) {
      var s = r.status || 'na';
      var ic = s === 'pass' ? 'check' : s === 'na' ? 'info' : 'ban';
      return '<li class="' + esc(s) + '"><span class="au-dot">' + I(ic) + '</span><span><b>' + esc(r.label) + '</b>' + (r.detail ? '<small>' + esc(r.detail) + '</small>' : '') + '</span></li>';
    }).join('') + '</ul>';
  }
  function plain(t) { return String(t || '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/`/g, ''); }

  /* Google PageSpeed Insights (Lighthouse) response -> the report shape used below */
  function fromPSI(j, url) {
    var lr = j.lighthouseResult || {}, cat = lr.categories || {}, au = lr.audits || {};
    function sc(k) { return cat[k] && cat[k].score !== null && cat[k].score !== undefined ? cat[k].score * 100 : null; }
    function st(id) { var a = au[id]; if (!a) return 'na'; if (a.scoreDisplayMode === 'notApplicable' || a.scoreDisplayMode === 'manual' || a.score === null || a.score === undefined) return 'na'; return a.score >= 0.9 ? 'pass' : a.score >= 0.5 ? 'warn' : 'fail'; }
    function row(label, id, passText) { var a = au[id]; if (!a) return null; var s = st(id); return { label: label, status: s, detail: s === 'pass' ? passText : plain(a.displayValue || a.title || '') }; }
    function num(id) { return au[id] && au[id].displayValue ? au[id].displayValue : null; }
    var rec = [];
    ['seo', 'performance', 'accessibility', 'best-practices'].forEach(function (c) {
      ((cat[c] || {}).auditRefs || []).forEach(function (ref) {
        var a = au[ref.id];
        if (!a || a.scoreDisplayMode === 'notApplicable' || a.scoreDisplayMode === 'informative' || a.scoreDisplayMode === 'manual' || a.score === null || a.score >= 0.9) return;
        rec.push({ w: (ref.weight || 0) + (c === 'seo' ? 2 : 0) + (a.score < 0.5 ? 1 : 0), priority: a.score < 0.5 ? 'High' : 'Medium', title: a.title, detail: plain(a.description).split('. ')[0].slice(0, 220) });
      });
    });
    rec.sort(function (x, y) { return y.w - x.w; });
    return {
      url: url, finalUrl: lr.finalDisplayedUrl || lr.finalUrl || url, scope: 'This page only, tested for mobile on a simulated mid-range phone connection.',
      scores: { overall: null, performance: sc('performance'), accessibility: sc('accessibility'), seo: sc('seo'), bestPractices: sc('best-practices') },
      mobile: [row('Has a mobile viewport', 'viewport', 'The page is set up for mobile screens.'), row('Text is readable on mobile', 'font-size', 'Text sizes are readable.'), row('Tap targets are big enough', 'tap-targets', 'Buttons and links are easy to tap.')].filter(Boolean),
      speed: [['Largest content shown', num('largest-contentful-paint')], ['First content shown', num('first-contentful-paint')], ['Speed Index', num('speed-index')], ['Total blocking time', num('total-blocking-time')], ['Layout shift', num('cumulative-layout-shift')]].filter(function (x) { return x[1]; }),
      onPage: [row('Page title', 'document-title', 'The page has a title.'), row('Meta description', 'meta-description', 'The page has a meta description.'), row('Headings are in order', 'heading-order', 'Headings follow a clear order.'), row('Links have descriptive text', 'link-text', 'Link text is descriptive.'), row('Images have alt text', 'image-alt', 'Images have alt text.')].filter(Boolean),
      technical: [row('Search engines can index the page', 'is-crawlable', 'The page can be indexed.'), row('Page loads successfully', 'http-status-code', 'The page returns a success status.'), row('robots.txt is valid', 'robots-txt', 'robots.txt looks fine.'), row('Canonical link', 'canonical', 'A valid canonical link is set.'), row('Links can be followed', 'crawlable-anchors', 'Links are crawlable.')].filter(Boolean),
      https: row('Uses HTTPS', 'is-on-https', 'The page is served securely over HTTPS.'),
      recommendations: rec.slice(0, 6),
      notTested: ['Broken links across the site (only this page was scanned)', 'Sitemap check', 'Keyword rankings and backlinks', 'Visibility in AI answers (ChatGPT, Gemini, Perplexity)']
    };
  }
  function reportHTML(r) {
    var sc = r.scores || {};
    var vals = [sc.performance, sc.accessibility, sc.seo, sc.bestPractices].filter(function (x) { return typeof x === 'number'; });
    var overall = typeof sc.overall === 'number' ? sc.overall : (vals.length === 4 ? vals.reduce(function (a, b) { return a + b; }, 0) / 4 : null);
    var h = '<span class="label">Free SEO audit</span><h2 id="dlgTitle">Results for <em>' + esc((r.finalUrl || r.url || '').replace(/^https?:\/\//, '').replace(/\/$/, '')) + '</em></h2>';
    h += '<p class="au-scope">' + esc(r.scope || 'Page-level results for the address you entered.') + ' Scores are Google Lighthouse scores out of 100; Overall is the average of the four. They are estimates, not guarantees.</p>';
    h += '<div class="au-scores">' + scoreRing('Overall', overall) + scoreRing('Performance', sc.performance) + scoreRing('SEO', sc.seo) + scoreRing('Accessibility', sc.accessibility) + scoreRing('Best practices', sc.bestPractices) + '</div>';
    h += '<div class="au-grid">';
    h += '<section><h3>' + I('mobile') + 'Mobile friendliness</h3>' + rows(r.mobile) + '</section>';
    h += '<section><h3>' + I('bolt') + 'Load speed</h3>' + ((r.speed && r.speed.length) ? '<ul class="au-kv">' + r.speed.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></li>'; }).join('') + '</ul>' : '<p class="au-none">Not tested.</p>') + '</section>';
    h += '<section><h3>' + I('search') + 'On-page SEO</h3>' + rows(r.onPage) + '</section>';
    h += '<section><h3>' + I('gear') + 'Technical SEO</h3>' + rows(r.technical.concat(r.https ? [r.https] : [])) + '</section>';
    h += '</div>';
    if (r.recommendations && r.recommendations.length) {
      h += '<h3 class="au-h">What to fix first</h3><ol class="au-rec">' + r.recommendations.map(function (x) { return '<li><span class="au-pri ' + esc((x.priority || '').toLowerCase()) + '">' + esc(x.priority || '') + '</span><span><b>' + esc(x.title) + '</b>' + (x.detail ? '<small>' + esc(x.detail) + '</small>' : '') + '</span></li>'; }).join('') + '</ol>';
    }
    if (r.notTested && r.notTested.length) h += '<div class="au-nt"><b>Not tested in this scan</b><ul>' + r.notTested.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    h += leadForm('audit-report', r.url || r.finalUrl, 'Want the detailed report?', 'Leave your details and we’ll send a detailed report with the next steps. You can also book a free strategy call.', 'Send me the detailed report');
    return h;
  }
  function leadForm(kind, url, title, text, button) {
    return '<form class="au-lead" novalidate data-kind="' + esc(kind) + '" data-url="' + esc(url || '') + '">' +
      '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' +
      '<div class="two"><div><label for="au-n">Your name *</label><input class="field" id="au-n" name="name" autocomplete="name" required></div>' +
      '<div><label for="au-e">Work email *</label><input class="field" id="au-e" name="email" type="email" autocomplete="email" required></div></div>' +
      (url ? '' : '<label for="au-u">Your website *</label><input class="field" id="au-u" name="website" inputmode="url" placeholder="yourwebsite.com" required>') +
      '<label class="check"><input type="checkbox" name="consent"><span>I agree to be contacted about this request. See our <a href="privacy.html" data-page>Privacy Policy</a>.</span></label>' +
      '<p class="err" role="alert" hidden></p>' +
      '<div class="actions"><button class="btn btn-accent" type="submit">' + esc(button) + '</button><button class="btn btn-out" type="button" data-open="consult" data-interest="Free SEO audit follow-up">Book a Free Strategy Call</button></div></form>';
  }
  function bindLead(root) {
    var f = $('.au-lead', root); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = $('.err', f), d = {};
      new FormData(f).forEach(function (v, k) { d[k] = String(v).trim(); });
      if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email || '')) { err.hidden = false; err.textContent = 'Please enter your name and a valid email.'; return; }
      var site = f.getAttribute('data-url') || d.website;
      var chk = normalise(site);
      if (chk.err) { err.hidden = false; err.textContent = chk.err; return; }
      if (!f.elements.consent.checked) { err.hidden = false; err.textContent = 'Please tick the box to agree to be contacted.'; return; }
      err.hidden = true;
      var payload = { type: f.getAttribute('data-kind'), name: d.name, email: d.email, website: chk.url, page: location.pathname.split('/').pop() || 'index.html' };
      var done = function (sent) {
        P.openDialog('<div class="thanks"><div class="tick">' + I('check') + '</div><h2 id="dlgTitle">Thank <em>you!</em></h2><p>We’ve got your request. Our team will review your website and get back to you.</p>' +
          (sent ? '' : '<p class="note">Preview mode: the form is not connected yet, so nothing was sent. Set the form address in <code>config.js</code>.</p>') +
          '<div class="actions" style="justify-content:center"><button class="btn" data-close>Close</button></div></div>');
      };
      var ep = S.forms && S.forms.endpoint;
      if (!ep) { done(false); return; }
      fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { if (!r.ok) throw new Error(); done(true); })
        .catch(function () { err.hidden = false; err.textContent = 'Sorry, something went wrong. Please try again or message us on WhatsApp.'; });
    });
  }
  function loading(url) {
    return '<span class="label">Free SEO audit</span><h2 id="dlgTitle">Checking <em>' + esc(url.replace(/^https?:\/\//, '').replace(/\/$/, '')) + '</em></h2>' +
      '<div class="au-load" role="status" aria-live="polite"><span class="au-spin" aria-hidden="true"></span><p id="auStep">Loading your page…</p><small>This usually takes 20 to 40 seconds. Please keep this window open.</small></div>';
  }
  function failure(msg, url) {
    return '<span class="label">Free SEO audit</span><h2 id="dlgTitle">We couldn’t finish <em>the scan.</em></h2><p>' + esc(msg) + '</p>' +
      '<div class="actions"><button class="btn btn-accent" type="button" id="auRetry">Try again</button><button class="btn btn-out" data-close>Close</button></div>' +
      leadForm('audit-request', url, 'Prefer a manual review?', 'Leave your details and our team will review your website by hand.', 'Request a manual review');
  }
  function run(url) {
    P.openDialog(loading(url), true);
    var steps = ['Loading your page…', 'Checking mobile friendliness…', 'Measuring load speed…', 'Reviewing titles, descriptions and headings…', 'Checking technical SEO…'], n = 0;
    var timer = setInterval(function () { var el = $('#auStep'); if (!el) { clearInterval(timer); return; } n = Math.min(n + 1, steps.length - 1); el.textContent = steps[n]; }, 6500);
    function end() { clearInterval(timer); }
    function show(html) { end(); P.openDialog(html, true); bindLead(dlg); }
    function fail(msg) { show(failure(msg, url)); var b = $('#auRetry'); if (b) b.onclick = function () { run(url); }; }
    var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 90000);
    var req;
    if (A.endpoint) req = fetch(A.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: url }), signal: ctl.signal }).then(function (r) { if (!r.ok) throw new Error('backend'); return r.json(); });
    else if (A.psiKey) req = fetch('https://www.googleapis.com/pagespeedonline/v5/runPagespeed?strategy=mobile&category=performance&category=accessibility&category=seo&category=best-practices&url=' + encodeURIComponent(url) + '&key=' + encodeURIComponent(A.psiKey), { signal: ctl.signal })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || j.error) { var e = new Error((j.error && j.error.message) || 'psi'); e.psi = true; throw e; } return fromPSI(j, url); }); });
    else {
      end(); clearTimeout(to);
      P.openDialog('<span class="label">Free SEO audit</span><h2 id="dlgTitle">Let’s review <em>' + esc(url.replace(/^https?:\/\//, '').replace(/\/$/, '')) + '</em></h2>' +
        '<p>The instant scan is not switched on yet. Leave your details and our team will review your website and send you the results.</p>' + leadForm('audit-request', url, 'Request your free review', 'No commitment. We’ll check your search visibility and suggest where to improve.', 'Request my free review'), true);
      bindLead(dlg); return;
    }
    req.then(function (r) { clearTimeout(to); if (!r || !r.scores) throw new Error('shape'); show(reportHTML(r)); })
      .catch(function (e) {
        clearTimeout(to);
        fail(e && e.name === 'AbortError' ? 'The scan took too long. The website may be slow or blocking automated checks.' :
          e && e.psi ? 'Google could not test that address. Check that the website is public and online, then try again.' : 'Something went wrong while scanning. Please try again in a moment.');
      });
  }
  function ask(prefill, msg) {
    P.openDialog('<span class="label">Free SEO audit</span><h2 id="dlgTitle">Check your <em>website.</em></h2><p>Enter your website address and we’ll scan the page for search, speed and mobile issues.</p>' +
      '<form class="au-ask" novalidate><label for="au-site" class="sr-label">Website address</label><input class="field" id="au-site" inputmode="url" autocomplete="url" placeholder="yourwebsite.com" value="' + esc(prefill || '') + '">' +
      '<p class="err" role="alert"' + (msg ? '' : ' hidden') + '>' + esc(msg || '') + '</p><button class="btn btn-accent" type="submit">Check My Site</button></form>');
    $('.au-ask', dlg).addEventListener('submit', function (e) { e.preventDefault(); start($('#au-site').value); });
  }
  function start(raw) {
    var r = normalise(raw);
    if (r.err) { ask(raw, r.err); return; }
    run(r.url);
  }
  window.PDAudit = { start: start, open: function () { ask(''); }, _fromPSI: fromPSI, _normalise: normalise, _report: reportHTML };
  document.addEventListener('click', function (e) { if (e.target.closest('[data-audit]')) { e.preventDefault(); ask(''); } });
})();
