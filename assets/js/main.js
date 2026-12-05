(function () {
  var root = document.querySelector('.as-root');
  if (!root) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : true;

  // 3D tilt on the laser card (pointer devices only, motion allowed)
  var card = document.querySelector('.as-hero-card');
  if (card && !reduce && fine) {
    var raf = 0;
    var move = function (e) {
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        card.style.setProperty('--rx', (-py * 11).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (px * 14).toFixed(2) + 'deg');
      });
    };
    var rest = function () {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    };
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', rest);
  }

  // Reveal sections once they enter the viewport
  var targets = document.querySelectorAll('.as-cred, .as-svc, .as-quote, .as-price-block, .as-clinic-photo, .as-clinic-copy, .as-doctor-copy');
  if (!('IntersectionObserver' in window) || reduce) {
    targets.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  targets.forEach(function (el) {
    if (el.classList.contains('as-in')) return;
    el.classList.add('as-reveal');
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  document.querySelectorAll('.as-reveal').forEach(function (el) { io.observe(el); });
})();
