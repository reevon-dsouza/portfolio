// Entrance motion: fade/slide [data-reveal] blocks in once. CSS hides them only when `js` is set.
// Without IntersectionObserver nothing is ever hidden: `js` is never set.
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');

  const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];

  // Stagger siblings that share a parent (capped at 8).
  const seen = new Map<Element, number>();
  for (const el of items) {
    const n = seen.get(el.parentElement!) ?? 0;
    seen.set(el.parentElement!, n + 1);
    el.style.setProperty('--i', String(Math.min(n, 8)));
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = reduced
    ? null
    : new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add('is-in');
            io!.unobserve(e.target);
          }
        },
        { rootMargin: '0px 0px -10% 0px' }, // threshold 0: tall blocks can never reach 20% visible
      );

  for (const el of items) {
    const r = el.getBoundingClientRect();
    // Module scripts run after first paint: anything already on screen must not start hidden.
    if (!io || (r.top < innerHeight && r.bottom > 0)) el.classList.add('is-in');
    else io.observe(el);
  }
}
