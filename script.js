/* Static JavaScript for Kwena Noka demo website */
const body = document.body;
const navToggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      body.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

// Gallery lightbox + filters
const allGalleryButtons = Array.from(document.querySelectorAll('[data-lightbox]'));
const filterButtons = Array.from(document.querySelectorAll('[data-gallery-filter]'));
const lightbox = document.querySelector('[data-lightbox-modal]');
const lightboxImg = document.querySelector('[data-lightbox-img]');
const lightboxTitle = document.querySelector('[data-lightbox-title]');
const lightboxClose = document.querySelector('[data-lightbox-close]');
const lightboxPrev = document.querySelector('[data-lightbox-prev]');
const lightboxNext = document.querySelector('[data-lightbox-next]');
let visibleGalleryButtons = [...allGalleryButtons];
let currentIndex = 0;

function syncVisibleGalleryButtons() {
  visibleGalleryButtons = allGalleryButtons.filter((button) => !button.hidden);
}

function openLightbox(index) {
  syncVisibleGalleryButtons();
  if (!lightbox || !lightboxImg || !visibleGalleryButtons[index]) return;

  currentIndex = index;
  const button = visibleGalleryButtons[currentIndex];
  const img = button.querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt || '';
  if (lightboxTitle) lightboxTitle.textContent = button.dataset.title || img.alt || 'Kwena Noka';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  body.style.overflow = 'hidden';
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  body.style.overflow = '';
}

function showNext(direction) {
  syncVisibleGalleryButtons();
  if (!visibleGalleryButtons.length) return;
  currentIndex = (currentIndex + direction + visibleGalleryButtons.length) % visibleGalleryButtons.length;
  openLightbox(currentIndex);
}

allGalleryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    syncVisibleGalleryButtons();
    const index = visibleGalleryButtons.indexOf(button);
    openLightbox(index >= 0 ? index : 0);
  });
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.galleryFilter;
    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    allGalleryButtons.forEach((item) => {
      const category = item.dataset.category || '';
      const show = filter === 'all' || category === filter;
      item.hidden = !show;
    });

    syncVisibleGalleryButtons();
  });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightboxPrev?.addEventListener('click', () => showNext(-1));
lightboxNext?.addEventListener('click', () => showNext(1));

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (!lightbox?.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowRight') showNext(1);
  if (event.key === 'ArrowLeft') showNext(-1);
});
