// NG Pure shared preview loader. Never wait indefinitely for off-screen media.
(() => {
  const root = document.documentElement;
  const overlay = document.getElementById('ng-site-loader');
  if (!overlay || !root.classList.contains('ng-loading')) return;

  const preview = new URLSearchParams(location.search).get('loader') === 'preview';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = Number(window.ngLoaderStart) || 0;
  const elapsed = () => performance.now() - start;
  // The longer demonstration is opt-in through the preview URL only.
  const minimum = preview ? 6500 : (reduced ? 0 : 360);
  const deadline = preview ? 6500 : 2100;
  let ready = false;
  let closeTimer, removeTimer, deadlineTimer;

  function clearLoader() {
    clearTimeout(deadlineTimer);
    clearTimeout(closeTimer);
    clearTimeout(removeTimer);
    root.classList.remove('ng-loading', 'ng-loader-ready', 'ng-loader-exit');
    overlay.hidden = true;
  }

  function finish() {
    if (ready) return;
    ready = true;
    clearTimeout(deadlineTimer);
    closeTimer = setTimeout(() => {
      root.classList.add('ng-loader-ready');
      if (reduced) {
        clearLoader();
        return;
      }
      closeTimer = setTimeout(() => {
        root.classList.add('ng-loader-exit');
        removeTimer = setTimeout(clearLoader, 360);
      }, 90);
    }, Math.max(0, minimum - elapsed()));
  }

  deadlineTimer = setTimeout(finish, Math.max(0, deadline - elapsed()));
  if (document.readyState === 'complete') finish();
  else window.addEventListener('load', finish, { once: true });

  // A restored history entry is already loaded; never replay a blocking overlay.
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      ready = true;
      clearLoader();
    }
  });
})();
