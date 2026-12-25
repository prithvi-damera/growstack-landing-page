/* Growstack AI — investor page, frame 02: the game, built into the page.
   The card plays the game by itself as motion graphics (a live, muted, scaled copy that loops) while the
   section is on screen. "Play the game" opens the full game right here, over the page, with a way back. */
(() => {
  'use strict';
  const stage = document.querySelector('[data-game-stage]');
  const theater = document.getElementById('gtheater');
  if (!stage || !theater) return;
  const live = stage.querySelector('.game__live');
  const tStage = theater.querySelector('.gtheater__stage');
  const closeBtn = theater.querySelector('[data-game-close]');
  const SRC = 'game.html';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VW = 1280, VH = 800;          // the game is drawn at a laptop size, then scaled to the card
  let frame = null, near = false, open = false, back = null;

  const fit = () => { if (frame) frame.style.transform = `scale(${live.clientWidth / VW})`; };
  const startPreview = () => {
    if (frame || reduce || open) return;
    frame = document.createElement('iframe');
    frame.src = `${SRC}?embed=show`;
    frame.title = 'Growstack Bricks, playing by itself';
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.width = `${VW}px`;
    frame.style.height = `${VH}px`;
    frame.addEventListener('load', () => setTimeout(() => stage.classList.add('is-live'), 900));
    live.appendChild(frame);
    fit();
  };
  const stopPreview = () => {
    if (!frame) return;
    stage.classList.remove('is-live');
    frame.remove();
    frame = null;
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (near) startPreview(); else stopPreview();
    }, { rootMargin: '240px 0px' }).observe(stage);
  } else { near = true; startPreview(); }
  window.addEventListener('resize', fit, { passive: true });

  const stopWheel = (e) => e.stopPropagation();     // keep the page behind still while playing
  const openGame = () => {
    if (open) return;
    open = true;
    back = document.activeElement;
    stopPreview();
    const f = document.createElement('iframe');
    f.src = `${SRC}?embed=play`;
    f.title = 'Growstack Bricks';
    f.allow = 'fullscreen';
    tStage.appendChild(f);
    theater.hidden = false;
    document.documentElement.classList.add('gtheater-open');
    theater.addEventListener('wheel', stopWheel, { passive: true });
    theater.addEventListener('touchmove', stopWheel, { passive: true });
    requestAnimationFrame(() => { theater.classList.add('is-on'); closeBtn.focus({ preventScroll: true }); });
    f.addEventListener('load', () => { try { f.contentWindow.focus(); } catch (err) { /* nothing to do */ } });
  };
  const closeGame = () => {
    if (!open) return;
    open = false;
    theater.classList.remove('is-on');
    theater.hidden = true;
    tStage.innerHTML = '';
    document.documentElement.classList.remove('gtheater-open');
    theater.removeEventListener('wheel', stopWheel);
    theater.removeEventListener('touchmove', stopWheel);
    if (near) startPreview();
    if (back && back.focus) back.focus({ preventScroll: true });
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-game-open]')) { e.preventDefault(); openGame(); }
    else if (e.target.closest('[data-game-close]')) { e.preventDefault(); closeGame(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) closeGame(); });
  window.addEventListener('message', (e) => {
    if (e.origin === window.location.origin && e.data === 'gs-bricks:close') closeGame();
  });
})();
