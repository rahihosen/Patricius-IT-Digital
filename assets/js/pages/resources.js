/* ============================================================
   RESOURCES PAGE - articles (shown in a reading pop-up) + the
   SEO ROI calculator and Ad Budget Planner.
   ============================================================ */
(function () {
  'use strict';
  var P = window.PD;
  if (!P) return;
  var $ = P.$, $$ = P.$$, esc = P.esc, I = P.icon;

  /* ---------- Articles: edit the text here ----------
     topic = small label on the card; date = e.g. '2027-01-15' (hidden while empty).
     Reading time is worked out from the text. */
  var ARTICLES = {
    'saas-marketing': {
      topic: 'Strategy', date: '',
      title: 'Ready to get your brand noticed?',
      desc: 'A simple guide to reaching the right people and winning more customers.',
      cta: ['consult', 'Book a Free Strategy Call', 'SaaS marketing plan'],
      sections: [
        ['Start with the right customers', 'Define the type of business that needs what you sell, the person who makes buying decisions, and the problem you solve.'],
        ['Make your value clear', 'Show the benefits in language your buyers understand. Use a landing page, product demo and answers to common questions.'],
        ['Choose channels that fit', 'Search ads can reach people actively looking for a solution. Social and LinkedIn can help you introduce your product. SEO and useful content build longer-term visibility.'],
        ['Measure and improve', 'Track inquiries, demos, signups and customer conversions. Review which channels bring relevant prospects, not just clicks.']
      ]
    },
    'seo-aeo-geo': {
      topic: 'Search & AI', date: '',
      title: 'SEO, AEO, GEO — What’s the difference?',
      desc: 'Discover how customers find your business today.',
      cta: ['trial', 'Request a visibility audit', 'SEO and AI visibility audit'],
      sections: [
        ['SEO: Search Engine Optimization', 'Help people find your website in search results. Improve page titles, useful content, technical health and relevant links.'],
        ['AEO: Answer Engine Optimization', 'Make your content easy to use in direct answers. Write clear questions and answers, definitions and practical explanations.'],
        ['GEO: Generative Engine Optimization', 'Help AI-powered search tools discover and understand your business. Publish useful, accurate and credible information that can be found and referenced.'],
        ['Work on all three together', 'Start with a technically healthy website and genuinely helpful content. Track search performance and sample AI visibility over time. Results vary; rankings and AI recommendations cannot be guaranteed.']
      ]
    },
    'google-vs-linkedin': {
      topic: 'Advertising', date: '',
      title: 'Google Ads or LinkedIn Ads?',
      desc: 'Find out where your marketing budget could work better.',
      cta: ['consult', 'Book a Free Strategy Call', 'Google Ads or LinkedIn Ads advice'],
      sections: [
        ['Google Ads: capture demand', 'Reach people who are actively searching for what you offer. This is useful when buyers already know what problem they need to solve.'],
        ['LinkedIn Ads: reach specific buyers', 'Reach business audiences based on relevant professional characteristics where platform targeting permits. This is useful for B2B products and decision-makers.'],
        ['Choose based on your goal', 'Use search to capture existing demand. Consider LinkedIn when you need to introduce your product to a defined business audience. Test with a realistic budget.'],
        ['Measure the right outcome', 'Look beyond clicks. Measure relevant inquiries, demos and customer acquisition costs wherever reliable tracking is available.']
      ]
    }
  };

  /* ---------- Article details: topic, author, date, reading time (~200 words a minute) ---------- */
  var S = window.SITE || {};
  function minutes(a) {
    var words = (a.desc + ' ' + a.sections.map(function (s) { return s.join(' '); }).join(' ')).split(/\s+/).length;
    return Math.max(1, Math.round(words / 200));
  }
  function dateText(d) {
    var t = d ? new Date(d + 'T00:00:00') : null;
    return t && !isNaN(t) ? t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  }
  function metaHTML(a, withAuthor) {
    var bits = [];
    if (withAuthor) bits.push('By the ' + esc(S.name || '') + ' team');
    if (dateText(a.date)) bits.push(esc(dateText(a.date)));
    bits.push(I('clock') + minutes(a) + ' min read');
    return '<div class="res-meta"><span class="res-topic">' + esc(a.topic || 'Guide') + '</span>' +
      bits.map(function (b) { return '<span>' + b + '</span>'; }).join('') + '</div>';
  }
  Object.keys(ARTICLES).forEach(function (key) {
    var btn = $('[data-article="' + key + '"]'), card = btn && btn.closest('article'), h = card && card.querySelector('h3');
    if (h) h.insertAdjacentHTML('beforebegin', metaHTML(ARTICLES[key], false));
  });

  function openArticle(key) {
    var a = ARTICLES[key];
    if (!a) return;
    P.openDialog('<div class="article-body"><span class="label">Marketing guide</span><h2 id="dlgTitle">' + esc(a.title) + '</h2>' +
      metaHTML(a, true) +
      '<p class="lead">' + esc(a.desc) + '</p>' +
      a.sections.map(function (s) { return '<h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p>'; }).join('') +
      '<div class="actions"><button class="btn" data-open="' + a.cta[0] + '" data-interest="' + esc(a.cta[2]) + '">' + esc(a.cta[1]) + '</button>' +
      '<button class="btn btn-out" data-close>Back to resources</button></div></div>', true);
    if (history.replaceState) history.replaceState(null, '', '#' + key);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-article]');
    if (b) openArticle(b.getAttribute('data-article'));
  });
  if (ARTICLES[location.hash.slice(1)]) openArticle(location.hash.slice(1));

  /* ---------- Tools ---------- */
  $('#toolCurrency').outerHTML = P.currencySwitch();
  P.syncCurrency();

  function setMoneyDefaults() {
    var cur = P.currency();
    $$('[data-cur-code]').forEach(function (s) { s.textContent = cur; });
    $$('input[data-bdt]').forEach(function (inp) { inp.value = cur === 'BDT' ? inp.getAttribute('data-bdt') : inp.getAttribute('data-usd'); });
  }
  function num(id) { var el = document.getElementById(id); return el.value === '' ? NaN : Number(el.value); }
  function valid(ids) { return ids.every(function (id) { var el = document.getElementById(id); return el.value !== '' && el.validity.valid && isFinite(num(id)); }); }
  function moneyFmt(n) { return (P.currency() === 'BDT' ? '৳' : '$') + P.fmt(n); }
  function row(label, value, hl, ic, col) { return '<div class="result' + (hl ? ' hl' : '') + '"><span class="res-lbl">' + (ic ? '<i class="res-ic" style="--c:' + col + '">' + I(ic) + '</i>' : '') + label + '</span><strong>' + value + '</strong></div>'; }

  function calc() {
    if (valid(['visits', 'leadRate', 'customerRate', 'revenue', 'seoCost']) && num('seoCost') > 0) {
      var leads = num('visits') * num('leadRate') / 100;
      var customers = leads * num('customerRate') / 100;
      var revenue = customers * num('revenue');
      var roi = (revenue - num('seoCost')) / num('seoCost') * 100;
      $('#seoResult').innerHTML = row('Potential inquiries', P.fmt(leads), false, 'mail', '#2B5CFF') + row('Potential new customers', P.fmt(customers), false, 'users', '#7C5CFF') +
        row('Potential revenue', moneyFmt(revenue), false, 'chart', '#22A06B') + row('Estimated return on investment', P.fmt(roi) + '%', true, 'rocket', '#F59E0B');
    } else {
      $('#seoResult').innerHTML = '<div class="notice" style="margin:0">Enter numbers of zero or more, percentages from 0 to 100, and a monthly SEO budget above zero.</div>';
    }
    $('#adResult').innerHTML = valid(['targetLeads', 'cpl'])
      ? row('Suggested advertising budget', moneyFmt(num('targetLeads') * num('cpl')), true, 'megaphone', '#E1458B')
      : '<div class="notice" style="margin:0">Enter how many inquiries you want and the cost per inquiry.</div>';
  }
  setMoneyDefaults();
  calc();
  $$('#seoTool input, #adTool input').forEach(function (inp) { inp.addEventListener('input', calc); });
  $$('#seoTool, #adTool').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); }); });
  document.addEventListener('pd:currency', function () { setMoneyDefaults(); calc(); });
})();
