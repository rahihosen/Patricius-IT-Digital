/* Founder quote band (Why Us and Our Work): shows the real photo from config.js when set,
   and fades the photo and quote in once when the band scrolls into view. */
(function () {
  'use strict';
  var band = document.querySelector('.fq-band');
  if (!band) return;

  var photo = band.querySelector('[data-founder-photo]');
  var f = (window.SITE && window.SITE.founder) || {};
  if (photo && f.photo) {
    var img = document.createElement('img');
    img.src = f.photo;
    img.alt = (f.name || 'Mr. Himel') + ', ' + (f.title || 'Founder');
    img.loading = 'lazy';
    photo.textContent = '';
    photo.appendChild(img);
  }

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && 'IntersectionObserver' in window) {
    band.classList.add('fq-js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { band.classList.add('fq-seen'); io.disconnect(); }
      });
    }, { threshold: 0.3 });
    io.observe(band);
  }
})();
