(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !document.body) return;
  const navigation = performance.getEntriesByType('navigation')[0];
  try {
    if (sessionStorage.getItem('hairport-intro-seen') && navigation?.type !== 'reload') return;
    sessionStorage.setItem('hairport-intro-seen', '1');
  } catch (_) {
    if (!location.pathname.endsWith('index.html') && !location.pathname.endsWith('/')) return;
  }
  const intro = document.createElement('div');
  intro.className = 'logo-intro';
  intro.setAttribute('aria-hidden', 'true');
  const scene = document.createElement('div');
  scene.className = 'intro-scene';
  const halo = document.createElement('div');
  halo.className = 'intro-halo';
  const stack = document.createElement('div');
  stack.className = 'intro-stack';
  // Use real image elements so the logo also works when opened from a local file.
  for (let depth = 8; depth >= 1; depth--) {
    const layer = document.createElement('img');
    layer.className = 'intro-layer';
    layer.src = 'assets/logo.png';
    layer.alt = '';
    layer.style.setProperty('--depth', (-depth * 1.1) + 'px');
    stack.append(layer);
  }
  const face = document.createElement('img');
  face.className = 'intro-face';
  face.src = 'assets/logo.png';
  face.alt = '';
  stack.append(face);
  const caption = document.createElement('div');
  caption.className = 'intro-caption';
  caption.textContent = 'Hair Port Salon · Narhe';
  scene.append(halo, stack, caption);
  intro.append(scene);
  document.body.prepend(intro);
  document.documentElement.classList.add('intro-running');
  let timeout;
  function dismiss() {
    clearTimeout(timeout);
    intro.remove();
    document.documentElement.classList.remove('intro-running');
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('pagehide', dismiss);
    preference.removeEventListener('change', onPreference);
  }
  function onKey(event) {
    if (event.key === 'Escape' || event.key === 'Tab') dismiss();
  }
  function onPreference(event) { if (event.matches) dismiss(); }
  intro.addEventListener('click', dismiss, { once: true });
  intro.addEventListener('animationend', event => { if (event.target === intro) dismiss(); });
  document.addEventListener('keydown', onKey);
  window.addEventListener('pagehide', dismiss);
  preference.addEventListener('change', onPreference);
  timeout = setTimeout(dismiss, 3700);
})();
