if (document.getElementById("gallery-grid")) {
const gallery = [
  { file: 'texture-fade.jpg', title: 'Textured fade' },
  { file: 'classic-fade.jpg', title: 'Classic fade' },
  { file: 'curly-fade.jpg', title: 'Curly fade' },
  { file: 'curly-style.jpg', title: 'Curly styling' },
  { file: 'fade-profile.jpg', title: 'Signature cut' },
  { file: 'textured-style.jpg', title: 'Textured styling' },
  { file: 'detail-cut.jpg', title: 'Detail cut' },
  { file: 'design-cut.jpg', title: 'Design cut' },
  { file: 'curl-process.jpg', title: 'Curl preparation' },
  { file: 'curl-studio.jpg', title: 'Curl styling process' },
  { file: 'salon-interior.jpg', title: 'Inside the salon' },
  { file: 'highlight-process.jpg', title: 'Highlight preparation' }
];
const galleryGrid = document.getElementById('gallery-grid');
const moreGallery = document.getElementById('more-gallery');
const lightbox = document.getElementById('lightbox');
let expanded = false;
let photoIndex = 0;
const arrowSvg = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
function renderGallery() {
  galleryGrid.replaceChildren();
  gallery.slice(0, expanded ? gallery.length : 8).forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-tile';
    button.setAttribute('aria-label', 'View photo: ' + item.title);
    const image = document.createElement('img');
    image.src = 'assets/' + item.file;
    image.alt = item.title;
    image.loading = 'lazy';
    image.width = 300;
    image.height = 400;
    const caption = document.createElement('span');
    caption.textContent = item.title;
    const indicator = document.createElement('b');
    indicator.textContent = '↗';
    indicator.setAttribute('aria-hidden', 'true');
    caption.append(indicator);
    button.append(image, caption);
    button.addEventListener('click', () => {
      displayPhoto(index);
      lightbox.showModal();
    });
    galleryGrid.append(button);
  });
}
function displayPhoto(index) {
  photoIndex = (index + gallery.length) % gallery.length;
  const item = gallery[photoIndex];
  const image = document.getElementById('lightbox-image');
  image.src = 'assets/' + item.file;
  image.alt = item.title;
  document.getElementById('lightbox-caption').textContent = item.title + ' · ' + (photoIndex + 1) + ' / ' + gallery.length;
}
moreGallery.addEventListener('click', () => {
  expanded = !expanded;
  renderGallery();
  moreGallery.setAttribute('aria-expanded', String(expanded));
  moreGallery.innerHTML = (expanded ? 'Show fewer styles ' : 'View more styles ') + arrowSvg;
});
document.querySelector('.close-lightbox').addEventListener('click', () => lightbox.close());
document.querySelector('.light-prev').addEventListener('click', () => displayPhoto(photoIndex - 1));
document.querySelector('.light-next').addEventListener('click', () => displayPhoto(photoIndex + 1));
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); displayPhoto(photoIndex - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); displayPhoto(photoIndex + 1); }
});
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    const bounds = lightbox.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
  }
});
renderGallery();


}
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
function setMenu(open) {
  mobileNav.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
}
menuToggle.addEventListener('click', () => setMenu(mobileNav.hidden));
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('pointerdown', event => {
  if (mobileNav.hidden || mobileNav.contains(event.target) || menuToggle.contains(event.target)) return;
  setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!mobileNav.hidden && !mobileNav.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
});
window.matchMedia('(min-width: 851px)').addEventListener('change', event => { if (event.matches) setMenu(false); });


if (document.getElementById("booking-form")) {
const selectedService = new URLSearchParams(location.search).get('service');
const select = document.getElementById('service-select');
if (selectedService && Array.from(select.options).some(option => option.value === selectedService)) select.value = selectedService;
const dateInput = document.getElementById('visit-date');
function todayLocal() {
  const now = new Date();
  return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
}
dateInput.min = todayLocal();
document.getElementById('booking-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  dateInput.min = todayLocal();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = 'Hello Hair Port Salon, I would like to enquire about an appointment.\nName: ' + data.get('name').trim() + '\nService: ' + data.get('service') + '\nPreferred date: ' + data.get('date') + '\nPreferred time: ' + data.get('time');
  const link = 'https://wa.me/919322678539?text=' + encodeURIComponent(message);
  const status = document.getElementById('form-status');
  status.replaceChildren(document.createTextNode('Your enquiry is ready. '));
  const fallback = document.createElement('a');
  fallback.href = link;
  fallback.target = '_blank';
  fallback.rel = 'noopener';
  fallback.textContent = 'Open WhatsApp to send it.';
  fallback.style.textDecoration = 'underline';
  status.append(fallback);
  window.open(link, '_blank', 'noopener,noreferrer');
});


}
const instagram = document.getElementById('instagram-link');
if (SALON_SETTINGS.instagramUrl) {
  instagram.href = SALON_SETTINGS.instagramUrl;
  instagram.hidden = false;
}
if (SALON_SETTINGS.googleMapsUrl && document.getElementById('maps-link')) {
  document.getElementById('maps-link').href = SALON_SETTINGS.googleMapsUrl;
}
document.getElementById('show-map')?.addEventListener('click', event => {
  const container = document.getElementById('map-frame');
  if (container.hidden) {
    if (!container.firstChild) {
      const frame = document.createElement('iframe');
      frame.title = 'Map of Hair Port Salon area';
      const mapPlace = SALON_SETTINGS.googleMapsCoordinates || 'Hair Port Salon, Shop 4, Muktai Plaza, JSPM College, Narhe';
      frame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(mapPlace) + '&z=17&output=embed';
      frame.loading = 'lazy';
      container.append(frame);
    }
    container.hidden = false;
    event.currentTarget.textContent = 'Hide map';
  } else {
    container.hidden = true;
    event.currentTarget.textContent = 'Show map here';
  }
  event.currentTarget.setAttribute('aria-expanded', String(!container.hidden));
});
if (SALON_SETTINGS.youtubeEmbedUrl && document.getElementById('video-section')) {
  const frame = document.createElement('iframe');
  frame.title = 'Hair Port Salon video';
  frame.src = SALON_SETTINGS.youtubeEmbedUrl;
  frame.loading = 'lazy';
  frame.allowFullscreen = true;
  document.getElementById('video-frame').append(frame);
  document.getElementById('video-section').hidden = false;
}
if (document.getElementById('reviews') && Array.isArray(SALON_SETTINGS.testimonials) && SALON_SETTINGS.testimonials.length) {
  const list = document.getElementById('review-list');
  SALON_SETTINGS.testimonials.forEach(review => {
    const quote = document.createElement('blockquote');
    const words = document.createElement('p');
    const author = document.createElement('cite');
    words.textContent = review.quote;
    author.textContent = review.name;
    quote.append(words, author);
    list.append(quote);
  });
  document.getElementById('reviews').hidden = false;
}
if (SALON_SETTINGS.googleAnalyticsId) {
  const id = SALON_SETTINGS.googleAnalyticsId;
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.append(script);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id);
}
