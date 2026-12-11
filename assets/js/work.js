/* Why Us and Our Work pages: tabs, flip cards, counters, and the parts filled from data files. */
(function () {
  var P = window.PD, $ = P.$, $$ = P.$$, esc = P.esc;
  var S = window.SITE || {}, X = window.EXPERIENCE || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function list(a) { return (a || []).filter(Boolean); }

  /* ---------- Tabs (hero panel and project highlights) ---------- */
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[role="tab"]', box);
    function pick(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    }
    box.addEventListener('click', function (e) {
      var t = e.target.closest('[role="tab"]');
      if (t) pick(t);
    });
    box.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(e.target), step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (i < 0 || !step) return;
      e.preventDefault();
      pick(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });

  // "See this project" opens the matching tab further down
  $$('[data-project-tab]').forEach(function (a) {
    a.addEventListener('click', function () {
      var t = document.getElementById('pt-' + a.getAttribute('data-project-tab'));
      if (t) t.click();
    });
  });

  /* ---------- Challenge cards: hover on a computer, tap on a phone ---------- */
  $$('.wu-flip').forEach(function (b) {
    b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  });

  /* ---------- Counters: count up once, when they come into view ---------- */
  var nums = $('.wu-nums');
  if (nums && !reduced && 'IntersectionObserver' in window) {
    var els = $$('[data-count]', nums);
    els.forEach(function (el) { el.textContent = '0' + el.getAttribute('data-suffix'); });
    var io = new IntersectionObserver(function (found) {
      if (!found[0].isIntersecting) return;
      io.disconnect();
      var start = null;
      requestAnimationFrame(function step(now) {
        if (start === null) start = now;
        var k = Math.min(1, (now - start) / 1400), ease = 1 - Math.pow(1 - k, 3);
        els.forEach(function (el) { el.textContent = Math.round(el.getAttribute('data-count') * ease) + el.getAttribute('data-suffix'); });
        if (k < 1) requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    io.observe(nums);
  }

  /* ---------- Picture, logo and quote boxes ----------
     A real file shows when it is listed. An empty box shows only while showPlaceholders is on. */
  var holders = X.showPlaceholders === true;
  function box(v) {
    if (v.image) return '<button type="button" class="wu-pic" data-title="' + esc(v.label) + '" data-image="' + esc(v.image) + '"><img src="' + esc(v.image) + '" alt="' + esc(v.label) + '" loading="lazy"></button>';
    return '<span class="wu-ph"><b>' + esc(v.label) + '</b>' + (v.note ? '<small>' + esc(v.note) + '</small>' : '') + '</span>';
  }
  function visible(a) { return list(a).filter(function (v) { return v.label && (v.image || holders); }); }
  var visuals = X.visuals || {};
  var campaign = list(((window.PROJECTS || [])[0] || {}).media).filter(function (m) { return m.title && (m.image || m.video); });

  // hero panel: boxes replace the icon cards
  $$('[data-stack]').forEach(function (el) {
    var v = visible((visuals.hero || {})[el.getAttribute('data-stack')]);
    if (!v.length) { el.setAttribute('aria-hidden', 'true'); return; }
    el.classList.add('boxes');
    el.innerHTML = v.slice(0, 3).map(box).join('');
  });

  // project tabs, Our Work campaign and the team section
  $$('[data-shots]').forEach(function (el) {
    var id = el.getAttribute('data-shots'), v = visible(visuals[id]);
    if (id === 'factorkpi' && campaign.length) {
      if (document.getElementById('campaignMedia')) { el.hidden = true; return; }
      v = campaign.filter(function (m) { return m.image; }).map(function (m) { return { label: m.title, image: m.image }; });
    }
    if (!v.length) {
      el.hidden = true;
      var panel = el.closest('.wu-proj');
      if (panel) panel.classList.add('wide');
      return;
    }
    el.innerHTML = v.slice(0, 5).map(box).join('');
    var made = document.getElementById('campaignMade');
    if (made && id === 'factorkpi') made.hidden = true;
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.wu-pic');
    if (b && window.PDWork) window.PDWork.open({ title: b.getAttribute('data-title'), image: b.getAttribute('data-image'), alt: b.getAttribute('data-title') });
  });

  /* ---------- Logos ---------- */
  var logos = list(X.logos).filter(function (l) { return l.name && l.image; });
  if (!logos.length && holders) logos = list(X.sampleLogos);
  function logo(l) { return '<img src="' + esc(l.image) + '" alt="' + esc(l.name) + '" loading="lazy">'; }
  function slots(n, word) { var out = ''; while (n-- > 0) out += '<li class="wu-ph">' + word + '</li>'; return out; }
  var strip = $('#logoStrip'), wall = $('#collaborations');
  if (strip && (logos.length || holders)) {
    /* sliding strip, like the one on the home page: two identical rows, the second makes the loop seamless */
    var items = logos.map(function (l) { return '<li>' + logo(l).replace(' loading="lazy"', '') + '</li>'; });
    while (items.length && items.length < 12) items = items.concat(items);
    var row = items.length ? items.join('') : slots(12, 'LOGO'), track = $('.wu-track', strip);
    track.innerHTML = '<ul>' + row + '</ul><ul aria-hidden="true">' + row + '</ul>';
    track.style.animationDuration = (items.length || 12) * 3 + 's';
    strip.hidden = false;
  }
  if (wall && (logos.length || holders)) {
    $('.wu-logos', wall).innerHTML = logos.length ? logos.map(function (l) {
      return '<li>' + (l.url ? '<a href="' + esc(l.url) + '">' + logo(l) + '<span>Read our story →</span></a>' : logo(l)) + '</li>';
    }).join('') : slots(X.logoSlots || 0, 'Logo');
    if (X.logoSlots) $('.wu-logos', wall).innerHTML += '<li class="wu-total"><b>' + X.logoSlots + '</b><small>Business collaborations</small></li>';
    wall.hidden = false;
  }

  var media = $('#campaignMedia');
  if (media && campaign.length) {
    media.innerHTML = campaign.map(function (m, i) {
      return '<button type="button" class="g-item" data-i="' + i + '" aria-label="' + esc((m.video ? 'Play: ' : 'View: ') + m.title) + '">' +
        (m.image ? '<img src="' + esc(m.image) + '" alt="' + esc(m.alt || m.title) + '" loading="lazy">' : '') +
        '<span class="gi-cap"><b>' + esc(m.title) + '</b></span></button>';
    }).join('');
    media.addEventListener('click', function (e) {
      var b = e.target.closest('.g-item');
      if (b && window.PDWork) window.PDWork.open(campaign[Number(b.getAttribute('data-i'))]);
    });
    media.hidden = false;
    $('#campaignMade').classList.add('small');
  }

  /* ---------- Team photo and founder message (config.js) ---------- */
  var team = $('#teamPhoto');
  if (team && S.teamPhoto) {
    team.innerHTML = '<img src="' + esc(S.teamPhoto) + '" alt="The ' + esc(S.name) + ' team" loading="lazy">';
    team.hidden = false;
  }
  var founder = $('#founder'), f = S.founder || {};
  if (founder && f.name && f.quote) {
    founder.innerHTML = '<p>' + esc(f.quote) + '</p><cite>' + esc(f.name) + ', ' + esc(f.title || 'Founder') + '</cite>';
    founder.hidden = false;
  }

  /* ---------- Partner quotes ---------- */
  var quotes = list(X.quotes).filter(function (q) { return (q.quote && q.name) || (holders && q.company); }), sec = $('#partners');
  if (sec && quotes.length) {
    $('.wu-quotes', sec).innerHTML = quotes.map(function (q, i) {
      var ready = q.quote && q.name, s = (!ready && holders && list(X.sampleAuthors)[i]) || {}, logo = q.logo || s.logo;
      return '<figure>' + (q.type ? '<small>' + esc(q.type) + '</small>' : '') + '<blockquote' + (ready ? '' : ' class="empty-q"') + '>' +
        esc(ready ? q.quote : '[Existing ' + q.company + ' testimonial, shown word for word once approved]') + '</blockquote><figcaption>' +
        (logo ? '<img src="' + esc(logo) + '" alt="">' : '<i class="wu-ph">LOGO</i>') +
        '<span><b>' + esc(ready ? q.name : s.name || 'Name, Role') + '</b>' + esc([ready ? q.role : s.role, q.company].filter(Boolean).join(', ')) + '</span></figcaption></figure>';
    }).join('');
    sec.hidden = false;
  }
})();
