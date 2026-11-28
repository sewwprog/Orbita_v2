
(() => {
  const root = document.documentElement;
  const viewport = window.visualViewport;
  let frame = 0;
  let restingHeight = window.innerHeight;
  let restingWidth = window.innerWidth;

  const updateViewport = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const height = viewport?.height || window.innerHeight;
      const focused = document.activeElement;
      const typing = focused instanceof Element && focused.matches(
        'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]'
      );
      // Android may resize the layout viewport too; retain the pre-keyboard height.
      // A large width change indicates rotation rather than a keyboard opening.
      if (!typing || Math.abs(window.innerWidth - restingWidth) > 80) {
        restingHeight = window.innerHeight;
        restingWidth = window.innerWidth;
      }
      const unzoomed = !viewport || Math.abs(viewport.scale - 1) < 0.05;
      const keyboard = Boolean(typing && unzoomed && restingHeight - height > 140);
      root.style.setProperty('--app-height', height + 'px');
      root.style.setProperty('--app-top', (viewport?.offsetTop || 0) + 'px');
      root.classList.toggle('pwa-keyboard', keyboard);

      // Keep fields inside a scrollable sheet visible after the viewport shrinks.
      if (keyboard) requestAnimationFrame(() => {
        if (document.activeElement !== focused) return;
        const content = focused.closest('.sheet-content');
        if (!content) return;
        const bounds = content.getBoundingClientRect();
        const field = focused.getBoundingClientRect();
        if (field.bottom > bounds.bottom - 20) content.scrollTop += field.bottom - bounds.bottom + 20;
        else if (field.top < bounds.top + 20) content.scrollTop -= bounds.top + 20 - field.top;
      });
    });
  };
  window.addEventListener('resize', updateViewport, { passive: true });
  viewport?.addEventListener('resize', updateViewport, { passive: true });
  viewport?.addEventListener('scroll', updateViewport, { passive: true });
  document.addEventListener('focusin', updateViewport);
  document.addEventListener('focusout', updateViewport);
  updateViewport();
  if ('serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Orbit offline setup:', error));
    }, { once: true });
  }
})();
