/* Site-wide motion. Nothing is hidden unless this file runs, so pages are complete without it.
   Each entry: what to animate, how, and the gap between neighbours in seconds. Styles are in src/styles/motion.css. */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('mo') || !('IntersectionObserver' in window)) return;
  const $ = (s, el = document) => [...el.querySelectorAll(s)];

  /* page titles arrive word by word */
  $('.id-hero h1,.page-head h1,.p-head h1,.vd-hero h1').forEach((h) => {
    if (h.children.length) return;
    h.innerHTML = h.textContent.trim().split(/\s+/).map((w, k) => `<span class="mo-word" style="--k:${k}">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
  });

  const plan = [
    /* pictures print over their colour block */
    ['article.pcard:not([data-cat]) .proof img', 'wipe', .12, 2], ['.wpost .proof>*', 'wipe', .12, 3], ['.more-grid .proof img', 'wipe', .1, 4],
    ['.ig-two .proof img,.ig-job.n3 .proof img', 'wipe', .14, 3], ['.ig-job:not(.n3) .proof img', 'wipe', .14, 3],
    ['.bm-gallery .bm-frame img,.bm-event-more .bm-frame img', 'wipe', .1, 3], ['.vd-aud-i img', 'wipe', .12, 3], ['.vd-calls img', 'wipe', 0, 1], ['.vd-ev img', 'wipe', .12, 2],
    /* rows */
    ['.vd-role article', 'row', 0, 1], ['.path-row,.xp-list>li', 'row', 0, 1], ['.phs-doubts li', 'row', 0, 1],
    /* small things pop in one at a time */
    ['.bm-dots i', 'pop', .07], ['.phs-dots i.on', 'pop', .06], ['.vd-role li', 'pop', .09], ['.ar-order li', 'pop', .07], ['.ar-node.ar-wide li', 'pop', .1], ['.tools .tag-row li', 'pop', .05],
    /* one-offs */
    ['.vd-ruler', 'ruler', 0, 1], ['.ar-pal>div', 'fold', .14], ['.ar-stages', 'down', 0, 1], ['.ar-lanes', 'spine', 0, 1], ['.bm-award-card', 'shine', 0, 1],
    ['.phs-ways>div:first-child li', 'step', .5], ['.phs-ways .win li', 'step', .16],
  ];
  const jobs = new Map();
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    jobs.get(e.target).forEach((el) => {
      const go = () => el.classList.add('mo-seen');
      if (el.tagName !== 'IMG' || el.complete) return go();
      /* never reveal an empty picture, but never wait on one for long either */
      el.addEventListener('load', go, { once: true });
      setTimeout(go, 2500);
    });
  }), { threshold: .2, rootMargin: '0px 0px -6% 0px' });
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    $('img[loading="lazy"]', e.target).forEach((im) => { im.loading = 'eager'; });
  }), { rootMargin: '900px 0px' });
  const watch = (at, el) => { if (!jobs.has(at)) { jobs.set(at, []); seen.observe(at); } jobs.get(at).push(el); };
  plan.forEach(([sel, kind, gap, wrap]) => {
    const count = new Map();
    $(sel).forEach((el, n) => {
      const p = el.parentElement, k = wrap ? n % wrap : (count.get(p) || 0);
      count.set(p, k + 1);
      el.classList.add('mo-w', 'mo-' + kind);
      if (kind === 'wipe') near.observe(p);
      el.style.setProperty('--mo-d', (k * gap).toFixed(2) + 's');
      /* clipped elements don't count as visible, so their parent is watched instead */
      watch(['wipe', 'ruler', 'down'].includes(kind) || (!wrap && gap) ? p : el, el);
    });
  });
  /* Verdentra timeline: events surface in the order they happened */
  const lanes = document.querySelector('.vd-lanes'), ruler = document.querySelector('.vd-ruler');
  if (lanes) $('.vd-lane li').forEach((li) => {
    li.classList.add('mo-w', li.parentElement.classList.contains('vd-o') ? 'mo-rise' : 'mo-sink');
    li.style.setProperty('--mo-d', ruler.offsetParent ? (parseInt(li.style.getPropertyValue('--c'), 10) * .12).toFixed(2) + 's' : '0s');
    watch(ruler.offsetParent ? lanes : li, li);
  });

  /* funnel numbers count up */
  const nums = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    nums.unobserve(e.target);
    const el = e.target, full = el.textContent, end = parseInt(full.replace(/\D/g, ''), 10), tail = full.replace(/[\d,]/g, ''), t0 = performance.now();
    const tick = (t) => { const v = Math.min(1, Math.max(0, (t - t0) / 1300)); el.textContent = v < 1 ? Math.round(end * (1 - (1 - v) ** 3)).toLocaleString('en') + tail : full; if (v < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .4 });
  $('.ig-funnel b').forEach((el) => nums.observe(el));

  /* key lines darken word by word with the scroll, and articles show how far you've read */
  const lines = $('.phs-line,.ar-phil .ar-giant').filter((l) => !l.children.length);
  lines.forEach((l) => { l.classList.add('mo-read'); l.innerHTML = l.textContent.trim().split(/\s+/).map((w) => `<span>${w}</span>`).join(' '); });
  let bar = null;
  if (/^\/blog\/[^/]+\/$/.test(location.pathname)) { bar = document.createElement('i'); bar.className = 'mo-bar'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar); }
  if (!lines.length && !bar) return;
  const main = document.getElementById('main');
  let queued = false;
  const run = () => {
    queued = false;
    lines.forEach((l) => { const r = l.getBoundingClientRect(), p = (innerHeight * .9 - r.top) / (innerHeight * .45 + r.height * .3), w = l.children; for (let k = 0; k < w.length; k++) w[k].classList.toggle('on', p > (k + 1) / w.length); });
    if (bar) { const r = main.getBoundingClientRect(); bar.style.transform = `scaleX(${Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)))})`; }
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(run); } }, { passive: true });
  run();
})();
