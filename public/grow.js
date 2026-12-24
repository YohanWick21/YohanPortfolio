/* Bars marked data-grow fill once when they scroll into view. Without JS or with reduced motion they are simply full. */
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); } }), { threshold: .3 });
  document.querySelectorAll('[data-grow]').forEach(el => { el.classList.add('wait'); io.observe(el); });
})();
