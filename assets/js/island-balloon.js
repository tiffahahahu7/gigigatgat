(() => {
  const balloon = document.getElementById('island-balloon-top');
  if (!balloon) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let flying = false;
  const sync = () => {
    if (!flying) balloon.hidden = window.scrollY < 250;
  };
  window.addEventListener('scroll', sync, { passive: true });
  sync();
  balloon.addEventListener('click', event => {
    event.preventDefault();
    if (flying) return;
    if (reducedMotion.matches) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      sync();
      return;
    }
    flying = true;
    balloon.classList.add('is-flying');
    balloon.setAttribute('aria-disabled', 'true');
    const startY = window.scrollY;
    const start = performance.now();
    // Own the scroll timing so the balloon and page arrive together.
    const duration = 1300;
    const tick = now => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo({ top: startY * (1 - eased), behavior: 'instant' });
      if (progress < 1) requestAnimationFrame(tick);
      else {
        balloon.hidden = true;
        balloon.classList.remove('is-flying');
        balloon.removeAttribute('aria-disabled');
        flying = false;
        if (document.activeElement === balloon) {
          const top = document.getElementById('the-top');
          if (top) {
            top.setAttribute('tabindex', '-1');
            top.focus({ preventScroll: true });
          }
        }
        sync();
      }
    };
    requestAnimationFrame(tick);
  });
})();
