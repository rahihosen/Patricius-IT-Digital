/* ============================================================
   GUIDELINE SCRIPT (all pages, loaded after main.js)
   1. Scroll reveals + "only animate while visible"
   2. Home hero: muted preview video after 3 seconds
   3. Portfolio gallery (Home "Our work", Our Work page)
   4. 90-day process: scroll-driven colour change and points
   5. Pop-up (30 seconds or 50% scroll, once per visit)
   6. Free SEO audit (manual request: two fields, then a thank-you)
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

  /* ---------- 2a. Hero card: shows a still frame of the introduction; it plays only when clicked ---------- */
  (function () {
    var card = $('.g-vid[data-video-key="intro"]'), u = S.introVideoUrl || '';
    if (!card || !u) return;
    var el;
    if (/\.(mp4|webm|ogg)(\?|$)/i.test(u)) {
      el = document.createElement('video'); el.muted = true; el.playsInline = true; el.preload = 'metadata'; el.setAttribute('muted', '');
      el.addEventListener('loadeddata', show, { once: true }); el.src = u + '#t=0.1';
    } else if (/\.html?(\?|$)/i.test(u)) {      // the built-in animated introduction, held on one frame
      el = document.createElement('iframe'); el.tabIndex = -1; el.setAttribute('aria-hidden', 'true'); el.title = '';
      el.src = u + (u.indexOf('?') === -1 ? '?' : '&') + 'ui=0&pause=1&t=6';
      el.addEventListener('load', show);
    } else return;                                // YouTube/Vimeo links: keep the poster, a click plays it
    el.className = 'gv-live';
    function show() { card.classList.add('still'); }
    card.querySelector('.g-vid-art').appendChild(el);
  })();

  /* ---------- 2. Hero preview video ---------- */
  var hv = $('#heroVideo');
  if (hv && S.introVideoPoster) { hv.poster = S.introVideoPoster; hv.classList.add('on'); }   // still picture first
  if (hv && S.introVideoPreview && !reduced) {
    setTimeout(function () {
      if (/\.html?(\?|$)/i.test(S.introVideoPreview)) {   // a web-page preview (e.g. the demo) instead of an .mp4
        var fr = document.createElement('iframe'); fr.id = 'heroVideo'; fr.tabIndex = -1; fr.setAttribute('aria-hidden', 'true'); fr.style.border = '0'; fr.style.pointerEvents = 'none';
        fr.src = S.introVideoPreview; fr.addEventListener('load', function () { fr.classList.add('on'); }); hv.replaceWith(fr); hv = fr; return;
      }
      hv.src = S.introVideoPreview;
      hv.addEventListener('playing', function () { hv.classList.add('on'); }, { once: true });
      var p = hv.play(); if (p && p.catch) p.catch(function () {});
    }, 700);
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
  window.PDWork = { render: renderWork, items: items, open: open };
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
    // pin only when everything, button included, fits the screen: tighten first, otherwise let it scroll normally
    var inner = $('.wrap', stage);
    function fits() { return inner.offsetHeight + 44 <= stage.clientHeight; }
    function applyMode() {
      how.classList.remove('tight');
      pinned = pinMQ.matches; how.classList.toggle('pin', pinned);
      if (pinned && !fits()) {
        how.classList.add('tight');
        if (!fits()) { pinned = false; how.classList.remove('pin', 'tight'); }
      }
      update();
    }
    // stacked layout (phone/tablet): the bar fills smoothly while the three cards scroll past
    function stacked() {
      var first = phases[0].getBoundingClientRect(), last = phases[phases.length - 1].getBoundingClientRect();
      var vh = window.innerHeight, start = vh * 0.8, end = vh * 0.62;
      var span = (last.bottom - first.top) - (end - start);
      how.style.setProperty('--p', clamp(span > 0 ? (start - first.top) / span : 0, 0, 1).toFixed(4));
    }
    function update() {
      tick = false;
      if (!pinned) { stacked(); return; }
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
    window.addEventListener('resize', applyMode);
    window.addEventListener('load', applyMode);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(applyMode);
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

  /* ---------- 6. Free SEO audit: a request that the team reviews by hand ----------
     Two fields only. Sent to config.js forms.endpoint (your lead inbox / notification).
     The thank-you pop-up appears only after that address accepts the request. */
  var isEmail = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); };
  var isPhone = function (v) { return /^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, '').length >= 8 && v.replace(/\D/g, '').length <= 15; };
  var isLink = function (v) { return /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([\/?#]\S*)?$/i.test(v); };
  function askAudit() {
    P.openDialog(
      '<span class="label">Free SEO audit</span><h2 id="dlgTitle">How visible is your business <em>online?</em></h2>' +
      '<p>Let our team find out for you.</p>' +
      '<form class="form au-form" novalidate>' +
        '<label for="au-contact">Email or WhatsApp number</label><input class="field" id="au-contact" name="contact" autocomplete="email" placeholder="How can we reach you?" required>' +
        '<label for="au-link">Website or Facebook page link</label><input class="field" id="au-link" name="link" inputmode="url" autocomplete="url" placeholder="Paste your link here" required>' +
        '<p class="err" role="alert" hidden></p>' +
        '<button class="btn btn-accent btn-lg" type="submit">Request My Free Audit</button>' +
        '<p class="note">We use these details only to send your audit. See our <a href="privacy.html" data-page>Privacy Policy</a>.</p>' +
      '</form>');
    var f = $('.au-form', dlg), btn = $('button[type="submit"]', f), err = $('.err', f), busy = false;
    function fail(msg) { busy = false; btn.disabled = false; btn.textContent = 'Request My Free Audit'; err.hidden = false; err.textContent = msg; }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var contact = f.elements.contact.value.trim(), link = f.elements.link.value.trim();
      var byEmail = isEmail(contact);
      if (!byEmail && !isPhone(contact)) { fail('Enter a valid email address or WhatsApp number.'); f.elements.contact.focus(); return; }
      if (!isLink(link)) { fail('Paste your website or Facebook page link, like yourbusiness.com or facebook.com/yourpage.'); f.elements.link.focus(); return; }
      var ep = S.forms && S.forms.endpoint;
      if (!ep) { fail('Sorry, we couldn’t send your request: this form is not connected yet. Please try again later.'); return; }
      busy = true; err.hidden = true; btn.disabled = true; btn.textContent = 'Sending…';
      var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 20000);
      fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl.signal,
        body: JSON.stringify({ type: 'audit-request', contact: contact, contactType: byEmail ? 'email' : 'whatsapp', link: link, page: location.pathname.split('/').pop() || 'index.html' }) })
        .then(function (r) {
          clearTimeout(to);
          if (!r.ok) throw new Error();
          P.openDialog('<div class="thanks"><div class="tick">' + I('check') + '</div><h2 id="dlgTitle">Thank <em>you!</em></h2>' +
            '<p>We’ve received your request. Our team will review your online presence and reach out to you shortly with your audit results.</p>' +
            '<div class="actions" style="justify-content:center"><button class="btn btn-accent" data-close>Continue Exploring</button></div></div>');
        })
        .catch(function () { clearTimeout(to); fail('Sorry, something went wrong. Your details are still here, so please try again.'); });
    });
  }
  window.PDAudit = { open: askAudit };
  document.addEventListener('click', function (e) { if (e.target.closest('[data-audit]')) { e.preventDefault(); askAudit(); } });
})();
