// Shared behaviour for every page. No frameworks; ~5 KB.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];

/* ---------- reveal on scroll (once) ---------- */
const reveals = $$('.reveal');
if (reduce || !('IntersectionObserver' in window)) reveals.forEach((el) => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px 25% 0px' } /* reveal just before it scrolls in, so fast scrolling never shows a blank screen */);
  reveals.forEach((el) => io.observe(el));
}

/* ---------- mobile menu ---------- */
const menuBtn = $<HTMLButtonElement>('[data-menu]');
const bar = $('.os-bar');
const setMenu = (open: boolean) => { bar?.classList.toggle('is-open', open); menuBtn?.setAttribute('aria-expanded', String(open)); if (menuBtn) menuBtn.textContent = open ? 'Close' : 'Menu'; };
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
$$<HTMLAnchorElement>('#site-nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); } });

/* ---------- go-up (hidden near the footer so it never covers its links) ---------- */
const goUp = $('[data-go-up]');
const footer = $('.site-footer');
const onScroll = () => {
  const nearFooter = footer ? footer.getBoundingClientRect().top < innerHeight - 40 : false;
  goUp?.classList.toggle('is-visible', scrollY > innerHeight && !nearFooter);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();
goUp?.addEventListener('click', () => { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); ($('#main') as HTMLElement | null)?.focus?.(); });

/* ---------- scroll spy: header keys (home) and chapter tabs (stories) ---------- */
const spyLinks = $$<HTMLAnchorElement>('[data-spy]');
if (spyLinks.length) {
  const targets = spyLinks.map((a) => document.getElementById(a.hash.slice(1)));
  // Active = the last section whose top has passed 35% of the screen (or just below the sticky header); at the very bottom, the last section.
  const spy = () => {
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    let i = -1;
    targets.forEach((t, j) => {
      if (!t) return;
      // a section jumped to from a tab lands at its own scroll margin, so that position also counts as "reached"
      const line = Math.max(innerHeight * 0.35, pad + (parseFloat(getComputedStyle(t).scrollMarginTop) || 0) + 24);
      if (t.getBoundingClientRect().top <= line) i = j;
    });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = targets.length - 1;
    spyLinks.forEach((a, j) => {
      if (j === i) a.setAttribute('aria-current', a.dataset.spy === 'step' ? 'step' : 'true'); else a.removeAttribute('aria-current');
      a.dataset.state = j < i ? 'done' : j === i ? 'current' : 'upcoming';
    });
  };
  addEventListener('scroll', spy, { passive: true });
  spy();
}

/* ---------- character: turns very slightly toward the pointer (max 5°) ---------- */
const character = $('.character--live');
if (character && !reduce && matchMedia('(hover: hover)').matches) {
  let raf = 0;
  addEventListener('pointermove', (ev) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = character.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (ev.clientX - (r.left + r.width / 2)) / innerWidth * 2));
      const dy = Math.max(-1, Math.min(1, (ev.clientY - (r.top + r.height * 0.3)) / innerHeight * 2));
      character.style.setProperty('--tilt-x', `${(dx * 5).toFixed(2)}deg`);
      character.style.setProperty('--tilt-y', `${(-dy * 3).toFixed(2)}deg`);
    });
  }, { passive: true });
}

/* ---------- count-up for numeric targets ---------- */
const counters = $$<HTMLElement>('[data-count]');
if (counters.length && !reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target as HTMLElement; const final = el.textContent || ''; const m = final.match(/(\d+)/); if (!m) return;
    const n = +m[1]; const t0 = performance.now();
    const step = (t: number) => { const k = Math.min(1, (t - t0) / 600); const v = Math.round(n * (1 - Math.pow(1 - k, 3))); el.textContent = final.replace(m[1], String(v)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  counters.forEach((c) => io.observe(c));
}

/* ---------- discourage casual image copying ----------
 * Blocks the right-click menu and dragging on images only. Right-click on a page link that wraps an image
 * (e.g. a case-study card) still works, so "open in new tab" is kept. Text, scrolling and keyboard are untouched. */
document.addEventListener('contextmenu', (e) => {
  const t = e.target;
  if (!(t instanceof HTMLImageElement)) return;
  const link = t.closest('a');
  if (link && !/\.(webp|png|jpe?g|avif)(\?|#|$)/i.test(link.getAttribute('href') || '')) return;
  e.preventDefault();
});
document.addEventListener('dragstart', (e) => { if (e.target instanceof HTMLImageElement) e.preventDefault(); });
