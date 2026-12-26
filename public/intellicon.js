/* IntelliCon page: marks things as they come into view. .ic.go is set by the page itself when motion is allowed. */
(() => {
  const root = document.querySelector('.ic.go');
  if (!root) return;
  root.querySelectorAll('.ic-photos img,.ic-win img').forEach((im) => { im.loading = 'eager'; });
  const once = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); once.unobserve(e.target); } }), { threshold: .25 });
  root.querySelectorAll('[data-ic]').forEach((el) => once.observe(el));
  /* looping pieces only run while they are on screen */
  const live = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('now', e.isIntersecting)));
  root.querySelectorAll('[data-loop],.ic-wave').forEach((el) => live.observe(el));
  /* numbers count up once */
  const count = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    count.unobserve(e.target);
    const el = e.target, end = parseInt(el.dataset.to, 10), tail = el.dataset.tail, t0 = performance.now();
    const tick = (t) => { const v = Math.min(1, Math.max(0, (t - t0) / 1100)); el.textContent = Math.round(end * (1 - (1 - v) ** 3)) + tail; if (v < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  root.querySelectorAll('[data-n]').forEach((el) => { const m = el.textContent.match(/(\d+)(.*)/); el.dataset.to = m[1]; el.dataset.tail = m[2]; count.observe(el); });
  /* the flyer line turns red word by word as you scroll */
  const line = root.querySelector('[data-read]'), words = [...line.children];
  let queued = false;
  const read = () => {
    queued = false;
    const r = line.getBoundingClientRect(), p = (innerHeight * .88 - r.top) / (innerHeight * .42 + r.height * .4);
    words.forEach((w, k) => w.classList.toggle('on', p > (k + 1) / words.length));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(read); } }, { passive: true });
  read();
})();
