// Content remains visible when motion or IntersectionObserver is unavailable.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver;
let galleryObserver;
const revealSelector = '.section-head, .service-card, .gallery-tile, .about-photo, .about-copy, .booking-card, .visit-copy, .faq-list, .home-about';
function observeReveal(element) {
  if (!revealObserver || reducedMotion.matches || element.classList.contains('reveal-ready')) return;
  const bounds = element.getBoundingClientRect();
  if (bounds.top < window.innerHeight * 0.95) return;
  const siblings = Array.from(element.parentElement.children);
  element.style.setProperty('--reveal-delay', (siblings.indexOf(element) % 4) * 65 + 'ms');
  element.classList.add('reveal-ready');
  revealObserver.observe(element);
}
function startReveals() {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(revealSelector).forEach(observeReveal);
  const gallery = document.getElementById('gallery-grid');
  if (gallery && 'MutationObserver' in window) {
    galleryObserver = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node.nodeType === 1 && node.matches('.gallery-tile')) observeReveal(node);
      }));
    });
    galleryObserver.observe(gallery, { childList: true });
  }
}
function stopReveals() {
  revealObserver?.disconnect();
  galleryObserver?.disconnect();
  revealObserver = undefined;
  document.querySelectorAll('.reveal-ready').forEach(element => {
    element.classList.remove('reveal-ready', 'is-visible');
    element.style.removeProperty('--reveal-delay');
  });
}
startReveals();
reducedMotion.addEventListener('change', () => {
  stopReveals();
  if (!reducedMotion.matches) startReveals();
});
