/* Growstack site tabs — behaviour for the top bar on every page.
   - solid backing once scrolled, light over [data-dark] sections (unless the page's own script already does it)
   - phones: the bar slides away while reading down and comes back on any scroll up
   - Menu button and sheet under 920px (Esc, outside tap and a link close it)
   - tabs that point at a section of this page (data-spy) light up while that section is in view */
(() => {
  'use strict';
  const bar = document.querySelector('[data-gsn]');
  if (!bar) return;
  const btn = bar.querySelector('.gsn__menu');
  const sheet = bar.querySelector('.gsn__sheet');
  const pageKey = bar.getAttribute('data-page') || '';
  const pageDoesChrome = bar.hasAttribute('data-header') || bar.id === 'hdr';
  const stay = bar.hasAttribute('data-stay'); // pages with their own sticky bar under the tabs keep the tabs in place
  const small = window.matchMedia('(max-width: 919px)');
  const links = [...bar.querySelectorAll('a[data-k]')];
  const spies = [...new Set(links.map((a) => a.getAttribute('data-spy')).filter(Boolean))]
    .map((sel) => [sel, document.querySelector(sel)]).filter(([, el]) => el);
  let lastY = window.scrollY, ticking = false, current = '';

  const overDark = () => {
    const hit = document.elementsFromPoint(window.innerWidth / 2, bar.offsetHeight / 2).find((el) => !bar.contains(el));
    return !!(hit && hit.closest('[data-dark]'));
  };
  const setCurrent = (key) => {
    if (key === current) return;
    current = key;
    links.forEach((a) => {
      if (a.getAttribute('data-k') === key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  };
  const spy = () => {
    let key = pageKey;
    const line = window.innerHeight * 0.45;
    spies.forEach(([sel, el]) => {
      const r = el.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) {
        const a = links.find((l) => l.getAttribute('data-spy') === sel);
        if (a) key = a.getAttribute('data-k');
      }
    });
    setCurrent(key);
  };
  const update = () => {
    ticking = false;
    const y = window.scrollY;
    if (!pageDoesChrome) {
      bar.classList.toggle('is-scrolled', y > 8);
      bar.classList.toggle('is-dark', overDark());
    }
    const open = bar.classList.contains('is-open');
    if (small.matches && !open && !stay) {
      if (Math.abs(y - lastY) > 6) bar.classList.toggle('is-away', y > lastY && y > 160);
    } else bar.classList.remove('is-away');
    if (y <= 160) bar.classList.remove('is-away');
    spy();
    lastY = y;
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  const setOpen = (open) => {
    if (!btn || !sheet) return;
    bar.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('span').textContent = open ? 'Close' : 'Menu';
    sheet.hidden = !open;
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) { bar.classList.remove('is-away'); const first = sheet.querySelector('a'); if (first) first.focus({ preventScroll: true }); }
  };
  if (btn) btn.addEventListener('click', () => setOpen(!bar.classList.contains('is-open')));
  if (sheet) sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bar.classList.contains('is-open')) { setOpen(false); btn.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (bar.classList.contains('is-open') && !bar.contains(e.target)) setOpen(false);
  });
  const onSize = () => { if (!small.matches && bar.classList.contains('is-open')) setOpen(false); request(); };
  if (small.addEventListener) small.addEventListener('change', onSize); else small.addListener(onSize);

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', onSize, { passive: true });
  window.addEventListener('hashchange', request);
  update();
})();
