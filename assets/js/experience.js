/* Home: Experience & Achievements. The numbers count up from 0 once, when the cards scroll into view. */
(function () {
  var wrap = document.querySelector('.exp-cards');
  if (!wrap) return;
  var els = [].slice.call(wrap.querySelectorAll('[data-count]'));
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;     // the real numbers are already in the page
  els.forEach(function (el) { el.textContent = '0' + (el.getAttribute('data-suffix') || ''); });
  var io = new IntersectionObserver(function (found) {
    if (!found[0].isIntersecting) return;
    io.disconnect();                                              // once only
    var start = null;
    requestAnimationFrame(function step(now) {
      if (start === null) start = now;
      var k = Math.min(1, (now - start) / 1500), ease = 1 - Math.pow(1 - k, 3);
      els.forEach(function (el) { el.textContent = Math.round(el.getAttribute('data-count') * ease) + (el.getAttribute('data-suffix') || ''); });
      if (k < 1) requestAnimationFrame(step);
    });
  }, { threshold: 0.45 });
  io.observe(wrap);
})();
