/* ============================================================
   MAIN SCRIPT - page behaviour. Reads settings from config.js.
   ============================================================ */
(function () {
  'use strict';

  var S = window.SITE || {};
  if (window.PDLayout) window.PDLayout.end();   // footer, assistant, dialog (see layout.js)
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ICON = function (id) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; };
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

  /* ---------- 1. Fill in company name etc. from config.js ---------- */
  var computed = {
    initial: (S.name || '').trim().charAt(0).toUpperCase(),
    year: new Date().getFullYear()
  };
  $$('[data-site]').forEach(function (el) {
    var key = el.getAttribute('data-site');
    var val = (key in computed) ? computed[key] : S[key];
    if (val !== undefined && val !== null) el.textContent = val;
  });
  // Logo wordmark: company name with the last word in the accent colour
  $$('[data-site="logo-name"]').forEach(function (el) {
    var words = (S.name || '').trim().split(/\s+/), last = words.length > 1 ? words.pop() : '';
    el.innerHTML = esc(words.join(' ')) + (last ? ' <span class="brand-accent">' + esc(last) + '</span>' : '');
  });
  var pageTitle = document.body.getAttribute('data-title');
  document.title = pageTitle ? pageTitle + ' | ' + (S.name || '') : (S.name || '') + (S.tagline ? ' - ' + S.tagline : '');
  var meta = $('meta[name="description"]');
  if (meta && S.description && !meta.getAttribute('content')) meta.setAttribute('content', S.description);

  // Footer contact lines + social links (only shown when set in config.js)
  var lines = $('#contactLines');
  if (lines) {
    var first = lines.firstElementChild;   // the WhatsApp line stays last
    var addLine = function (html) { if (first) first.insertAdjacentHTML('beforebegin', html); else lines.insertAdjacentHTML('beforeend', html); };
    if (S.email) addLine('<li>' + ICON('mail') + '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></li>');
    if (S.phone) addLine('<li>' + ICON('phone') + '<a href="tel:' + esc(S.phone.replace(/\s/g, '')) + '">' + esc(S.phone) + '</a></li>');
    if (S.address) addLine('<li>' + ICON('pin') + '<span>' + esc(S.address) + '</span></li>');
    if (S.hours) addLine('<li>' + ICON('clock') + '<span>' + esc(S.hours) + '</span></li>');
  }
  var soc = $('#socials');
  if (soc && S.socials) {
    Object.keys(S.socials).forEach(function (k) {
      if (S.socials[k]) soc.insertAdjacentHTML('beforeend', '<a href="' + esc(S.socials[k]) + '" target="_blank" rel="noopener" aria-label="' + esc((S.name || '') + ' on ' + k) + '" title="' + esc(k) + '">' + ICON(k.toLowerCase()) + '</a>');
    });
  }

  /* ---------- 2. Toast + pages that are not built yet ---------- */
  var toastEl = $('#toast'), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-page]');
    if (!a) return;
    var file = (a.getAttribute('href') || '').split('#')[0];
    if ((S.pagesBuilt || []).indexOf(file) === -1) {
      e.preventDefault();
      if (dlg.open) dlg.close();
      setMega(false);
      toast('This page is coming soon.');
    }
  });

  /* ---------- 3. Mobile menu + services dropdown ---------- */
  var nav = $('#nav'), menuBtn = $('#menuToggle'), mega = $('#mega'), megaBtn = $('#megaToggle');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  });
  function setMega(open) {
    mega.classList.toggle('open', open);
    megaBtn.setAttribute('aria-expanded', open);
  }
  megaBtn.addEventListener('click', function (e) { e.stopPropagation(); setMega(!mega.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.navservice')) setMega(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMega(false); toggleChat(false); } });
  var navService = $('.navservice');
  var hoverOK = window.matchMedia('(min-width:991px) and (hover:hover)');
  navService.addEventListener('mouseenter', function () { if (hoverOK.matches) setMega(true); });
  navService.addEventListener('mouseleave', function () { if (hoverOK.matches) setMega(false); });

  /* ---------- 4. Sub-navigation: appears after the first section, then highlights while scrolling ---------- */
  var subnav = $('.subnav'), hero = $('#top'), siteHeader = $('.siteheader'), ticking = false;
  if (subnav && hero) (function () {             // home page only
  function checkSubnav() {
    ticking = false;
    subnav.classList.toggle('show', hero.getBoundingClientRect().bottom <= siteHeader.offsetHeight);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(checkSubnav); }
  }, { passive: true });
  window.addEventListener('resize', checkSubnav);
  checkSubnav();
  var subLinks = $$('#subnav a');
  var subWrap = $('#subnav'), ind = document.createElement('span'), indPlaced = false;
  ind.className = 'sub-ind nomove'; ind.setAttribute('aria-hidden', 'true');
  subWrap.appendChild(ind);
  function placeInd(follow) {
    var a = $('#subnav a.active');
    if (!a) { ind.style.opacity = 0; indPlaced = false; return; }
    ind.classList.toggle('nomove', !indPlaced);          // first placement: no travel from nowhere
    ind.style.width = a.offsetWidth + 'px';
    ind.style.transform = 'translate(' + a.offsetLeft + 'px,' + (a.offsetTop + a.offsetHeight - 2) + 'px)';
    ind.style.opacity = 1;
    indPlaced = true;
    if (follow && subWrap.scrollWidth > subWrap.clientWidth) {   // small screens: keep the active link in view
      subWrap.scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' });
    }
  }
  function setActive(id) {
    subLinks.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + id); });
    placeInd(true);
  }
  window.addEventListener('resize', function () { placeInd(false); });
  window.addEventListener('load', function () { placeInd(false); });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
  }, { rootMargin: '-30% 0px -60% 0px' });
  function watchSections() { $$('main section[id]').forEach(function (s) { spy.observe(s); }); }
  // page scripts (e.g. services.js) build some sections after this file runs, so wait for them
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchSections); else watchSections();
  subLinks.forEach(function (l) {
    l.addEventListener('click', function () { nav.classList.remove('open'); });
  });
  })();

  /* ---------- 4b. How we work: steps come one after another as you scroll ----------
     Wide screens: the section is pinned and your scroll position decides which step is shown (scrub, works up and down).
     Small / short screens: steps are stacked, so each one is revealed as it scrolls into view. */
  var howSec = $('#how');
  if (howSec && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var steps = $$('#how .step'), howWrap = $('#how .wrap'), howLabel = $('#how .label');
    var spacer = document.createElement('div'); spacer.setAttribute('aria-hidden', 'true'); howSec.appendChild(spacer);
    var pinMQ = window.matchMedia('(min-width: 991px) and (min-height: 650px)');
    var PIN_AT = [0.04, 0.34, 0.64];          // scroll progress at which step 1, 2, 3 appear
    var pinned = false, shown = 0, lastReveal = 0, howTimer, howTick = false, GAP = 650;
    howSec.classList.add('anim');

    var setStep = function (i, on) {            // used in pinned mode (steps are always side by side)
      steps[i].classList.toggle('shown', on);
      if (i > 0) steps[i - 1].classList.toggle('line-on', on);
    };
    var resetSteps = function () {
      shown = 0;
      steps.forEach(function (s) { s.classList.remove('shown', 'line-on'); });
      howSec.classList.remove('done');
    };
    var applyMode = function () {
      pinned = pinMQ.matches;
      howSec.classList.toggle('pin', pinned);
      spacer.style.height = pinned ? '170vh' : '0';
      resetSteps();
      howCheck();
    };

    var showNext = function () {                // stacked mode
      var s = steps[shown];
      s.classList.add('line-on', 'shown');
      shown++; lastReveal = Date.now();
      if (shown === steps.length) howSec.classList.add('done');
      clearTimeout(howTimer); howTimer = setTimeout(howCheck, GAP + 10);
    };

    var howCheck = function () {
      howTick = false;
      var vh = window.innerHeight;
      if (howLabel.getBoundingClientRect().top < vh * 0.92) howSec.classList.add('in');

      if (pinned) {
        var stickyTop = parseFloat(getComputedStyle(howWrap).top) || 0;
        var padTop = parseFloat(getComputedStyle(howSec).paddingTop) || 0;
        var travel = spacer.offsetHeight || 1;
        var p = (stickyTop - (howSec.getBoundingClientRect().top + padTop)) / travel;
        p = Math.max(0, Math.min(1, p));
        steps.forEach(function (s, i) { setStep(i, p >= PIN_AT[i]); });
        howSec.classList.toggle('done', p >= PIN_AT[steps.length - 1]);
        return;
      }

      if (shown >= steps.length) return;
      if (steps[shown].getBoundingClientRect().top < vh * 0.88) {
        var wait = lastReveal + GAP - Date.now();
        if (wait <= 0) showNext(); else { clearTimeout(howTimer); howTimer = setTimeout(howCheck, wait); }
      }
    };

    window.addEventListener('scroll', function () { if (!howTick) { howTick = true; requestAnimationFrame(howCheck); } }, { passive: true });
    window.addEventListener('resize', howCheck);
    if (pinMQ.addEventListener) pinMQ.addEventListener('change', applyMode); else pinMQ.addListener(applyMode);
    applyMode();
  }

  /* ---------- 5. FAQ: one open at a time (any .faq list on any page) ---------- */
  $$('.faq').forEach(function (list) {
    $$('details', list).forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) $$('details', list).forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  });

  /* ---------- 6. Dialog ---------- */
  var dlg = $('#dlg'), dlgBody = $('#dlgBody');
  function openDialog(html, noFocus) {
    dlgBody.innerHTML = html;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    if (!noFocus) {
      var first = dlgBody.querySelector('input,select,textarea,.btn');
      if (first) first.focus();
    }
  }
  $('#dlgClose').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---- Book a Free Strategy Call / Free Trial request form ---- */
  var GOALS = ['Generate more leads', 'Get more demos or signups', 'Improve search visibility', 'Build brand awareness',
    'Improve website conversions', 'Automate marketing and follow-ups', 'Other / not sure'];
  var BUDGETS = ['Under BDT 15,000', 'BDT 15,000-30,000', 'BDT 30,000-60,000', 'BDT 60,000+',
    'Under USD 300', 'USD 300-600', 'USD 600-1,200', 'USD 1,200+'];
  function opts(list, ph) {
    return '<option value="">' + esc(ph) + '</option>' + list.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('');
  }
  var COPY = {
    consult: {
      label: 'Free strategy call',
      title: 'Let’s talk about <em>your software.</em>',
      lead: 'Tell us what you’re building and where you want to grow. We’ll review your goals and suggest the next step.',
      expect: ['A quick review of your goals', 'A tailored recommendation', 'No commitment'],
      button: 'Book My Free Strategy Call'
    },
    trial: {
      label: 'Free trial',
      title: 'Test our approach <em>on your software.</em>',
      lead: 'Get an initial SEO and AI visibility audit to see where your software could improve.',
      expect: ['Initial search and AI visibility review', 'Practical opportunities to improve', 'Scope and eligibility confirmed by our team'],
      button: 'Request Free Trial',
      notice: '<strong>Standard Free Trial</strong><br>Proposed initial SEO and AI visibility audit. Final deliverables, duration and eligibility will be confirmed before work starts. No free advertising spend.'
    }
  };
  /* place (optional) = { intro: element, form: element } renders the form inside a page (Contact page)
     instead of the pop-up. carry = values to keep, e.g. { interest: 'Google Search Ads' }. */
  function requestForm(kind, carry, place) {
    carry = carry || {};
    var c = COPY[kind];
    var px = place ? 'p-' : 'f-';            // keeps ids unique if the pop-up opens on the Contact page too
    var H = place ? 'h1' : 'h2';
    var intro = '<span class="label">' + c.label + '</span><' + H + (place ? '' : ' id="dlgTitle"') + '>' + c.title + '</' + H + '>' +
      '<p' + (place ? ' class="lead"' : '') + '>' + c.lead + '</p>' +
      (place ? '<div class="panel expect-panel"><h3>What to expect</h3>' : '') +
      '<ul class="expect">' + c.expect.map(function (x) { return '<li>' + ICON('check-circle') + esc(x) + '</li>'; }).join('') + '</ul>' +
      (place ? '</div>' : '');
    var formHtml =
      '<form class="form" novalidate>' +
        '<div class="tabs" role="tablist">' +
          '<button type="button" role="tab" data-tab="consult" aria-selected="' + (kind === 'consult') + '">Strategy Call</button>' +
          '<button type="button" role="tab" data-tab="trial" aria-selected="' + (kind === 'trial') + '">Free Trial</button>' +
        '</div>' +
        (c.notice ? '<div class="notice">' + c.notice + '</div>' : '') +
        (carry.interest ? '<div class="notice"><strong>Your request:</strong> ' + esc(carry.interest) + '</div><input type="hidden" name="interest">' : '') +
        '<label for="' + px + 'name">Your name *</label><input class="field" id="' + px + 'name" name="name" required autocomplete="name" placeholder="Your full name">' +
        '<label for="' + px + 'email">Work email *</label><input class="field" id="' + px + 'email" name="email" type="email" required autocomplete="email" placeholder="you@company.com">' +
        '<label for="' + px + 'site">Company / software website *</label><input class="field" id="' + px + 'site" name="website" required inputmode="url" placeholder="e.g. yourcompany.com">' +
        '<label for="' + px + 'goal">Primary goal *</label><select class="field" id="' + px + 'goal" name="goal" required>' + opts(GOALS, 'Select your primary goal') + '</select>' +
        '<div class="two"><div><label for="' + px + 'budget">Estimated budget (optional)</label><select class="field" id="' + px + 'budget" name="budget">' + opts(BUDGETS, 'Select budget range') + '</select></div>' +
        '<div><label for="' + px + 'phone">Phone / WhatsApp (optional)</label><input class="field" id="' + px + 'phone" name="phone" type="tel" autocomplete="tel" placeholder="Your phone or WhatsApp"></div></div>' +
        '<label class="check"><input type="checkbox" name="consent"><span>I agree to be contacted about this inquiry. See our <a href="privacy.html" data-page>Privacy Policy</a>.</span></label>' +
        '<p class="err" role="alert" hidden></p>' +
        '<button class="btn" type="submit">' + c.button + '</button>' +
      '</form>';

    var host;
    if (place) { place.intro.innerHTML = intro; place.form.innerHTML = formHtml; host = place.form; }
    else { openDialog(intro + formHtml, true); host = dlgBody; }
    var form = $('form', host);
    Object.keys(carry).forEach(function (k) { if (form.elements[k] && k !== 'consent') form.elements[k].value = carry[k]; });
    if (!place && !carry.name) form.elements.name.focus();
    $$('.tabs button', form).forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-tab');
        if (t !== kind) requestForm(t, readForm(form), place);
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = $('.err', form);
      var d = readForm(form);
      var miss = !d.name || !d.website || !d.goal;
      if (miss || !/^\S+@\S+\.\S+$/.test(d.email || '')) {
        err.hidden = false;
        err.textContent = 'Please complete your name, a valid email, website and goal.';
        return;
      }
      if (!form.elements.consent.checked) {
        err.hidden = false;
        err.textContent = 'Please tick the box to agree to be contacted.';
        return;
      }
      err.hidden = true;
      d.type = kind;
      d.page = location.pathname.split('/').pop() || 'index.html';
      var done = function (sent) { if (place) form.reset(); thanks(kind, sent); };
      var endpoint = S.forms && S.forms.endpoint;
      if (!endpoint) { done(false); return; }
      fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { if (!r.ok) throw new Error(); done(true); })
        .catch(function () { err.hidden = false; err.textContent = 'Sorry, something went wrong. Please try again or message us on WhatsApp.'; });
    });
  }
  function readForm(form) {
    var d = {};
    new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
    return d;
  }
  function thanks(kind, sent) {
    var onHome = document.body.getAttribute('data-nav') === 'home';
    openDialog('<div class="thanks"><div class="tick">' + ICON('check') + '</div><h2 id="dlgTitle">Thank <em>you!</em></h2>' +
      '<p>Your request has been received. Our team will review your details and contact you soon.</p>' +
      (kind === 'trial' ? '<p>A trial request is not an approval. Our team will confirm eligibility and scope first.</p>' : '') +
      (sent ? '' : '<p class="note">Preview mode: this form is not connected yet, so nothing was sent. Set the form address in <code>config.js</code>.</p>') +
      '<div class="actions" style="justify-content:center">' +
      (onHome ? '<button class="btn" data-close>Back to Home</button>' : '<a class="btn" href="index.html">Back to Home</a>') +
      '<a class="btn btn-out" href="services.html" data-page>Explore Services</a></div></div>');
  }

  function videoDialog(title) {
    var html = '<span class="label">Video</span><h2 id="dlgTitle">' + esc(title || 'How we help software businesses grow') + '</h2>';
    if (S.introVideoUrl && !title) {
      html += '<div style="position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden"><iframe src="' + esc(S.introVideoUrl) +
        '" title="Introduction video" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
    } else {
      html += '<p>The approved video has not been added yet. This is a placeholder.</p>' +
        '<p>To add the introduction video, paste its embed link into <code>introVideoUrl</code> in <code>config.js</code>.</p>' +
        '<div class="actions"><button class="btn" data-close>Back to website</button></div>';
    }
    openDialog(html);
  }

  function whatsapp() {
    var n = (S.whatsappNumber || '').replace(/\D/g, '');
    if (!n) {
      openDialog('<span class="label">WhatsApp</span><h2 id="dlgTitle">Talk to our team.</h2>' +
        '<p>The official WhatsApp number has not been added yet.</p><p>Add it in <code>config.js</code> (<code>whatsappNumber</code>) and this button will open the chat.</p>' +
        '<div class="actions"><button class="btn" data-close>Back to website</button></div>');
      return;
    }
    window.open('https://wa.me/' + n + '?text=' + encodeURIComponent(S.whatsappMessage || ''), '_blank', 'noopener');
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open],[data-whatsapp],[data-close]');
    if (!t) return;
    if (t.hasAttribute('data-close')) { dlg.close(); return; }
    if (t.hasAttribute('data-whatsapp')) { e.preventDefault(); whatsapp(); return; }
    var what = t.getAttribute('data-open');
    toggleChat(false);
    setMega(false);
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.querySelector('use').setAttribute('href', '#i-menu');
    if (what === 'consult' || what === 'trial') requestForm(what, t.getAttribute('data-interest') ? { interest: t.getAttribute('data-interest') } : null);
    if (what === 'video') videoDialog(t.getAttribute('data-video-title'));
  });

  /* ---------- 7. Free SEO audit box (footer) ---------- */
  $('#auditForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('#auditUrl').value.trim();
    var err = $('#auditErr');
    if (!/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v)) {
      err.hidden = false;
      err.textContent = 'Enter a website address like yourwebsite.com';
      return;
    }
    err.hidden = true;
    openDialog('<span class="label">Free SEO audit</span><h2 id="dlgTitle">We will review ' + esc(v) + '</h2>' +
      '<p>Preview mode: the audit tool is not connected yet, so nothing was sent. Request a free trial and our team will follow up with an initial SEO and AI visibility review.</p>' +
      '<div class="actions"><button class="btn" data-open="trial">Request Free Trial</button><button class="btn btn-out" data-close>Close</button></div>');
  });

  /* ---------- 8. AI Growth Assistant (preview chat) ---------- */
  var chat = $('#chat'), chatBtn = $('#chatToggle'), log = $('#chatLog'), input = $('#chatInput');
  var lang = 'en';
  var T = {
    en: {
      hello: 'Hi! What are you trying to achieve?',
      hint: 'Preview: not connected to a live AI yet.',
      placeholder: 'Type your message...',
      quick: [['Explore services', 'services', 'layers'], ['Get a custom plan', 'plan', 'doc'], ['Free trial', 'trial', 'play'], ['Talk to our team', 'team', 'chat']],
      services: 'We help software businesses with social media, Google Ads, YouTube, SEO, AEO and GEO, content, website optimization and marketing automation.',
      plan: 'You can explore our monthly packages or request a tailored plan based on your budget. Tell us your goals and we will recommend what fits.',
      trial: 'You can request our standard free trial. An initial SEO and AI visibility audit is proposed; our team will confirm the scope and eligibility. Ad spend is not included.',
      demos: 'Google Search and LinkedIn may help you reach relevant buyers for your SaaS product. These channels can bring more targeted traffic, sign-ups and demo requests. Would you like to share your budget, or request a trial to get started?',
      seo: 'SEO, AEO and GEO help people discover your software through search and AI. Google Ads can also reach people actively searching for solutions.',
      team: 'Our team will be happy to talk. Choose how you would like to reach us.',
      free: 'This is a guided preview, not live AI. I can help you find services, pricing or a free strategy call.',
      consult: 'Book a Free Strategy Call', trialBtn: 'Request Free Trial', wa: 'WhatsApp our team'
    },
    bn: {
      hello: 'হ্যালো! আপনি কী অর্জন করতে চান?',
      hint: 'প্রিভিউ: এখনো লাইভ এআই-এর সাথে যুক্ত নয়।',
      placeholder: 'আপনার বার্তা লিখুন...',
      quick: [['সেবাসমূহ দেখুন', 'services', 'layers'], ['কাস্টম প্ল্যান নিন', 'plan', 'doc'], ['ফ্রি ট্রায়াল', 'trial', 'play'], ['আমাদের টিমের সাথে কথা বলুন', 'team', 'chat']],
      services: 'আমরা সফটওয়্যার ব্যবসাকে সোশ্যাল মিডিয়া, গুগল অ্যাডস, ইউটিউব, SEO, AEO ও GEO, কনটেন্ট, ওয়েবসাইট অপ্টিমাইজেশন এবং মার্কেটিং অটোমেশনে সাহায্য করি।',
      plan: 'আপনি আমাদের মাসিক প্যাকেজ দেখতে পারেন, অথবা বাজেট অনুযায়ী কাস্টম প্ল্যানের অনুরোধ করতে পারেন। আপনার লক্ষ্য জানান, আমরা উপযুক্ত পরামর্শ দেব।',
      trial: 'আপনি আমাদের স্ট্যান্ডার্ড ফ্রি ট্রায়ালের জন্য অনুরোধ করতে পারেন। প্রাথমিকভাবে একটি SEO ও এআই ভিজিবিলিটি অডিট প্রস্তাব করা হয়েছে; আমাদের টিম পরিধি ও যোগ্যতা নিশ্চিত করবে। বিজ্ঞাপন খরচ অন্তর্ভুক্ত নয়।',
      demos: 'গুগল সার্চ ও লিংকডইন সঠিক ক্রেতাদের কাছে পৌঁছাতে এবং আরও ডেমো অনুরোধ পেতে সাহায্য করতে পারে। আপনি কি বাজেট জানাতে চান, নাকি ট্রায়ালের জন্য অনুরোধ করবেন?',
      seo: 'SEO, AEO ও GEO সার্চ এবং এআই-এর মাধ্যমে মানুষকে আপনার সফটওয়্যার খুঁজে পেতে সাহায্য করে। গুগল অ্যাডসও সমাধান খুঁজছেন এমন মানুষের কাছে পৌঁছাতে পারে।',
      team: 'আমাদের টিম আপনার সাথে কথা বলতে প্রস্তুত। কীভাবে যোগাযোগ করতে চান বেছে নিন।',
      free: 'এটি একটি গাইডেড প্রিভিউ, লাইভ এআই নয়। আমি সেবা, মূল্য বা বিনামূল্যে পরামর্শ খুঁজে পেতে সাহায্য করতে পারি।',
      consult: 'বিনামূল্যে পরামর্শ', trialBtn: 'ফ্রি ট্রায়ালের অনুরোধ', wa: 'WhatsApp-এ কথা বলুন'
    }
  };
  function bot(html) { log.insertAdjacentHTML('beforeend', '<div class="bubble">' + html + '</div>'); log.scrollTop = log.scrollHeight; }
  function me(text) { log.insertAdjacentHTML('beforeend', '<div class="bubble me">' + esc(text) + '</div>'); log.scrollTop = log.scrollHeight; }
  function actions(key) {
    var t = T[lang];
    var first = (key === 'trial' || key === 'demos')
      ? '<button class="solid" data-open="trial">' + ICON('play') + esc(t.trialBtn) + '</button>'
      : '<button class="solid" data-open="consult">' + esc(t.consult) + '</button>';
    return '<div class="row">' + first + '<button data-whatsapp>' + ICON('whatsapp') + esc(t.wa) + '</button></div>';
  }
  function greet() {
    var t = T[lang];
    log.innerHTML = '';
    bot(esc(t.hello) + '<div class="note">' + esc(t.hint) + '</div><div class="row grid">' + t.quick.map(function (q) {
      return '<button data-q="' + q[1] + '">' + ICON(q[2]) + esc(q[0]) + '</button>';
    }).join('') + '</div>');
    input.placeholder = t.placeholder;
  }
  function answer(key, label) {
    var t = T[lang];
    if (label) me(label);
    bot(esc(t[key] || t.free) + actions(key));
  }
  function route(text) {
    var l = text.toLowerCase();
    if (/trial|ট্রায়াল/.test(l)) return 'trial';
    if (/price|pricing|budget|plan|cost|package|প্ল্যান|মূল্য|বাজেট/.test(l)) return 'plan';
    if (/demo|lead|sales|user|sign.?up|ডেমো/.test(l)) return 'demos';
    if (/seo|search|google|aeo|geo|visibility/.test(l)) return 'seo';
    if (/service|সেবা/.test(l)) return 'services';
    if (/contact|human|team|talk|whatsapp|টিম/.test(l)) return 'team';
    return 'free';
  }
  log.addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]');
    if (b) answer(b.getAttribute('data-q'), b.textContent.trim());
  });
  $$('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.getAttribute('data-lang');
      $$('.lang button').forEach(function (x) { x.classList.toggle('on', x === b); });
      greet();
    });
  });
  $('#chatForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (!v) return;
    me(v);
    input.value = '';
    setTimeout(function () { answer(route(v)); }, 400);
  });
  function toggleChat(open) {
    if (open === undefined) open = !chat.classList.contains('open');
    chat.classList.toggle('open', open);
    chatBtn.setAttribute('aria-expanded', open);
    if (open && !log.children.length) greet();
    if (open) input.focus();
  }
  chatBtn.addEventListener('click', function () { toggleChat(); });
  $('#chatClose').addEventListener('click', function () { toggleChat(false); });

  /* ---------- 10. Currency (BDT / USD) - shared by Services, Pricing and the tools ---------- */
  var CUR_KEY = 'pdCurrency';
  function getCurrency() {
    var c = null;
    try { c = localStorage.getItem(CUR_KEY); } catch (e) { /* storage blocked */ }
    if (c !== 'BDT' && c !== 'USD') c = S.defaultCurrency === 'USD' ? 'USD' : 'BDT';
    return c;
  }
  function setCurrency(c) {
    try { localStorage.setItem(CUR_KEY, c); } catch (e) { /* storage blocked */ }
    syncCurrencySwitches();
    document.dispatchEvent(new CustomEvent('pd:currency', { detail: c }));
  }
  function syncCurrencySwitches() {
    var c = getCurrency();
    $$('[data-cur]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cur') === c); });
  }
  function fmtNum(n) { return Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  function money(bdt, usd) { return getCurrency() === 'BDT' ? '৳' + fmtNum(bdt) : '$' + fmtNum(usd); }
  function currencySwitch() {
    return '<div class="currency" role="group" aria-label="Choose currency"><span>Currency</span>' +
      '<button type="button" data-cur="BDT">BDT (৳)</button><button type="button" data-cur="USD">USD ($)</button></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cur]');
    if (b && b.getAttribute('data-cur') !== getCurrency()) setCurrency(b.getAttribute('data-cur'));
  });

  /* ---------- 11. Helpers for the page scripts (assets/js/pages/*.js) ---------- */
  window.PD = {
    $: $, $$: $$, esc: esc, icon: ICON, toast: toast,
    openDialog: openDialog, requestForm: requestForm, videoDialog: videoDialog, whatsapp: whatsapp,
    currency: getCurrency, setCurrency: setCurrency, money: money, fmt: fmtNum,
    currencySwitch: currencySwitch, syncCurrency: syncCurrencySwitches
  };

  /* ---------- 13. Gentle fade-up as sections scroll into view ----------
     Skips the home hero and "How we work" (they have their own animation).
     Runs after page scripts so sections built by script (Services) are included. */
  function setupReveal() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var items = [];
    $$('main .section:not(#how) > .wrap, main .page-hero > .wrap, main .cta-band > .wrap').forEach(function (wrap) {
      var kids = wrap.closest('.cta-band') ? [wrap] : Array.prototype.slice.call(wrap.children);
      kids.forEach(function (el, i) {
        if (el.matches('script, style, [hidden]')) return;
        el.classList.add('rv');
        el.style.setProperty('--rv-d', Math.min(i, 4) * 0.08 + 's');
        items.push(el);
      });
    });
    // show everything that is in view or already scrolled past (also covers fast scrolls and anchor jumps)
    var waiting = false;
    function sweep() {
      waiting = false;
      var limit = window.innerHeight * 0.92;
      items = items.filter(function (el) {
        if (el.getBoundingClientRect().top < limit) { el.classList.add('rv-in'); return false; }
        return true;
      });
      if (!items.length) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); }
    }
    function onScroll() { if (!waiting) { waiting = true; setTimeout(sweep, 60); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    sweep();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupReveal);
  else setupReveal();

  /* ---------- 12. Palette preview button (paletteSwitcher in config.js) ---------- */
  (function () {
    var LIST = window.PD_PALETTES || [], KEY = 'pdPalette';
    function store(v) { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch (e) {} }
    function current() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
    if (!S.paletteSwitcher || !LIST.length) {   // switched off: drop any preview so visitors see the real palette
      var old = $('#pdPaletteLink'); if (old) old.remove();
      store('');
      return;
    }
    function apply(file) {
      var link = $('#pdPaletteLink');
      if (!file) { if (link) link.remove(); }
      else {
        if (!link) { link = document.createElement('link'); link.rel = 'stylesheet'; link.id = 'pdPaletteLink'; document.head.appendChild(link); }
        link.href = 'assets/css/palettes/' + file;
      }
      store(file);
      mark();
    }
    function mark() {
      var cur = current();
      $$('.pal-opt', panel).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pal') === cur)); });
    }
    var palIcon = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.6 0-.5-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.9.7-1.6 1.6-1.6h1.9A4.6 4.6 0 0 0 21 11.1C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11.5" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15.5" cy="7.8" r="1.2"/></svg>';
    var fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'pal-fab'; fab.setAttribute('aria-label', 'Preview colour palettes');
    fab.setAttribute('aria-expanded', 'false'); fab.setAttribute('aria-controls', 'palPanel');
    fab.innerHTML = palIcon + '<span>Colours</span>';
    var panel = document.createElement('div');
    panel.className = 'pal-panel'; panel.id = 'palPanel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Preview colour palettes');
    panel.innerHTML =
      '<div class="pal-head"><div><strong>Preview colour palettes</strong><small>Changes only this browser. Pick one, then browse the site.</small></div>' +
      '<button type="button" class="pal-x" aria-label="Close">&times;</button></div>' +
      '<div class="pal-list">' + LIST.map(function (p, i) {
        return '<button type="button" class="pal-opt" data-pal="' + esc(p.file) + '" aria-pressed="false">' +
          '<span class="pal-sw">' + p.swatch.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span>' +
          '<span class="pal-name"><b>' + (i + 1) + '. ' + esc(p.name) + '</b>' + (p.from ? '<small>from ' + esc(p.from) + '</small>' : '') + '</span>' +
          '<svg class="ic pal-tick" aria-hidden="true"><use href="#i-check"/></svg></button>';
      }).join('') + '</div>' +
      '<button type="button" class="pal-opt pal-reset" data-pal="" aria-pressed="false"><span class="pal-name"><b>Site default</b><small>the palette set in assets/css/palette.css</small></span><svg class="ic pal-tick" aria-hidden="true"><use href="#i-check"/></svg></button>';
    document.body.appendChild(fab);
    document.body.appendChild(panel);
    function open(on) {
      panel.hidden = !on;
      fab.setAttribute('aria-expanded', String(on));
      if (on) { mark(); var sel = $('.pal-opt[aria-pressed="true"]', panel) || $('.pal-opt', panel); sel.focus(); }
    }
    fab.addEventListener('click', function () { open(panel.hidden); });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('.pal-x')) { open(false); fab.focus(); return; }
      var b = e.target.closest('.pal-opt');
      if (!b) return;
      var file = b.getAttribute('data-pal'), p = LIST.filter(function (x) { return x.file === file; })[0];
      apply(file);
      toast(p ? 'Palette: ' + p.name : 'Back to the site default palette');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); fab.focus(); } });
    document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && !fab.contains(e.target)) open(false); });
  })();

  /* ---------- 9. Optional pop-up (set popup.enabled in config.js) ---------- */
  if (S.popup && S.popup.enabled && !sessionStorage.getItem('popupSeen')) {
    setTimeout(function () {
      if (dlg.open) return;
      sessionStorage.setItem('popupSeen', '1');
      openDialog('<h2 id="dlgTitle">Thousands of SaaS products. Why should <em>customers choose yours?</em></h2>' +
        '<p>Let us help you reach the right buyers.</p>' +
        '<div class="actions"><button class="btn" data-open="consult">Book a Free Strategy Call</button><button class="btn btn-out" data-open="trial">Request Free Trial</button></div>');
    }, (S.popup.delaySeconds || 30) * 1000);
  }
})();
