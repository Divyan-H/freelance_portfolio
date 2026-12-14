// Motion only. Every page reads fine without this file.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = s => [...document.querySelectorAll(s)];

  // Email: open the mail app, and copy the address for people who have none set up.
  $$('[data-copy]').forEach(a => a.addEventListener('click', () => {
    navigator.clipboard?.writeText(a.dataset.copy).then(() => {
      const note = a.closest('section')?.querySelector('.copied');
      if (note) note.textContent = 'Opening your email app. The address is copied too.';
    }).catch(() => {});
  }));

  // Scroll progress, header shadow and hero parallax, once per frame.
  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'progress' }));
  const hero = document.querySelector('.hero');
  let queued = false;
  const paint = () => {
    queued = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    document.documentElement.classList.toggle('scrolled', y > 8);
    if (hero && !still && y < hero.offsetHeight + 200) hero.style.setProperty('--sy', y.toFixed(0));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  requestAnimationFrame(paint);

  if (still || !('IntersectionObserver' in window)) return;

  // Reveal on scroll. Only things below the first screen are hidden first, so nothing flashes.
  const items = $$('[data-reveal], [data-stagger] > *, .prose > h2, .prose > ul, .prose > ol, .cta h2, .cta p, .cta .actions');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
    const el = e.target;
    io.unobserve(el);
    el.classList.add('in');
    el.addEventListener('transitionend', function done(ev) {
      if (ev.target !== el || ev.propertyName !== 'transform') return;
      el.classList.remove('pre');
      el.style.removeProperty('--d');
      el.removeEventListener('transitionend', done);
    });
  }), { rootMargin: '0px 0px -8% 0px' });

  requestAnimationFrame(() => {
    const fold = innerHeight * 0.92;
    const below = items.filter(el => el.getBoundingClientRect().top >= fold); // all reads before any write
    below.forEach(el => {
    const i = el.parentElement.matches('[data-stagger], .offers, .works') ? [...el.parentElement.children].indexOf(el) % 4 : 0;
    el.style.setProperty('--d', `${i * 90}ms`);
    el.classList.add('pre');
    io.observe(el);
    });
  });

  // Project screenshots lean towards the pointer.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.work .shot').forEach(s => {
      s.addEventListener('pointermove', e => {
        const r = s.getBoundingClientRect();
        s.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
        s.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 7}deg`);
      });
      s.addEventListener('pointerleave', () => { s.style.removeProperty('--rx'); s.style.removeProperty('--ry'); });
    });
  }
})();
