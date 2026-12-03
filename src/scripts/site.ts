// Shared behaviour for every page. No frameworks; ~5 KB.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];

/* ---------- reveal on scroll (once) ---------- */
const reveals = $$('.reveal');
if (reduce || !('IntersectionObserver' in window)) reveals.forEach((el) => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -15% 0px' });
  reveals.forEach((el) => io.observe(el));
}

/* ---------- go-up + scroll rail ---------- */
const goUp = $('[data-go-up]');
const thumb = $('.scroll-rail__thumb');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? scrollY / max : 0;
  if (thumb) thumb.style.top = `${p * (240 - 56)}px`;
  goUp?.classList.toggle('is-visible', scrollY > innerHeight);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();
goUp?.addEventListener('click', () => { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); ($('#main') as HTMLElement | null)?.focus?.(); });

/* ---------- scroll spy: header keys (home) and chapter tabs (stories) ---------- */
const spyLinks = $$<HTMLAnchorElement>('[data-spy]');
if (spyLinks.length && 'IntersectionObserver' in window) {
  const targets = spyLinks.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean) as HTMLElement[];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = targets.indexOf(e.target as HTMLElement);
      spyLinks.forEach((a, j) => {
        if (j === i) a.setAttribute('aria-current', a.dataset.spy === 'step' ? 'step' : 'true'); else a.removeAttribute('aria-current');
        a.dataset.state = j < i ? 'done' : j === i ? 'current' : 'upcoming';
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  targets.forEach((t) => io.observe(t));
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

/* ---------- keyboard shortcuts F1 / F2 / F3 (home only) ---------- */
const shortcuts = $$<HTMLAnchorElement>('[data-shortcut]');
if (shortcuts.length) {
  addEventListener('keydown', (ev) => {
    const t = ev.target as HTMLElement;
    if (t.closest('input, textarea, [contenteditable]') || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const a = shortcuts.find((s) => s.dataset.shortcut === ev.key);
    if (a) { ev.preventDefault(); a.click(); }
  });
}

/* ---------- folder pop-ups (<dialog>) ---------- */
$$<HTMLButtonElement>('[data-open-popup]').forEach((btn) => {
  const dlg = document.getElementById(btn.dataset.openPopup!) as HTMLDialogElement | null;
  if (!dlg) return;
  btn.addEventListener('click', () => {
    const r = btn.getBoundingClientRect();
    dlg.style.setProperty('--from-x', `${r.left + r.width / 2 - innerWidth / 2}px`);
    dlg.style.setProperty('--from-y', `${r.top + r.height / 2 - innerHeight / 2}px`);
    dlg.showModal();
  });
  dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); });
  $$('[data-close]', dlg).forEach((c) => c.addEventListener('click', () => dlg.close()));
  dlg.addEventListener('close', () => btn.focus());
});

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
