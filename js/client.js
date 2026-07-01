/* ═══════════════════════════════════════════════════════
   HUS. AGENCY — js/client.js
   Shared logic for client showcase pages
   (client-1.html / client-2.html / client-3.html)
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────
   1. LANGUAGE SYSTEM (Arabic default, shared key with homepage)
───────────────────────────────────── */
let currentLang = localStorage.getItem('husLang') || 'ar';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('husLang', lang);

  const html = document.documentElement;
  html.lang = lang;
  html.dir  = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-ar]').forEach(el => {
    const val = el.getAttribute('data-' + lang);
    if (val !== null) el.textContent = val;
  });

  document.querySelectorAll('.lang-toggle, .cs-lang-toggle').forEach(btn => {
    const arSpan = btn.querySelector('.lang-ar');
    const enSpan = btn.querySelector('.lang-en');
    if (arSpan) arSpan.classList.toggle('active', lang === 'ar');
    if (enSpan) enSpan.classList.toggle('active', lang === 'en');
  });

  const titleEl = document.querySelector('title');
  if (titleEl && titleEl.dataset.ar) {
    document.title = titleEl.getAttribute('data-' + lang);
  }
}

function toggleLanguage() {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
}

document.querySelectorAll('#langToggle, #langToggleMobile').forEach(btn => {
  if (btn) btn.addEventListener('click', toggleLanguage);
});

window.addEventListener('DOMContentLoaded', () => applyLanguage(currentLang));

/* ─────────────────────────────────────
   2. TOPBAR — scroll state
───────────────────────────────────── */
const topbar = document.querySelector('.cs-topbar');
if (topbar) {
  window.addEventListener('scroll', () => {
    topbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ─────────────────────────────────────
   3. SCROLL REVEAL
───────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const parent   = entry.target.parentElement;
    const siblings = Array.from(parent.querySelectorAll(':scope > .reveal'));
    const idx      = siblings.indexOf(entry.target);
    setTimeout(() => entry.target.classList.add('visible'), Math.min(idx * 80, 360));
    revealObs.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => revealObs.observe(el));

/* ─────────────────────────────────────
   4. STAT COUNTERS (cs-stat-num)
───────────────────────────────────── */
function animateStatCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  if (isNaN(target)) return;
  const start = performance.now();
  const dur   = 1600;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round((1 - Math.pow(2, -10 * p)) * target);
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

let statsTriggered = false;
const statsRow = document.querySelector('.cs-stats-row');
if (statsRow) {
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !statsTriggered) {
      statsTriggered = true;
      statsRow.querySelectorAll('.cs-stat-num[data-target]').forEach(animateStatCounter);
    }
  }, { threshold: 0.4 }).observe(statsRow);
}

/* ─────────────────────────────────────
   5. CUSTOM VIDEO PLAYER
   Shows a play button overlay; if the video file is missing
   (onerror fires), shows a placeholder instead.
───────────────────────────────────── */
const csVideo       = document.getElementById('csVideo');
const csVideoPlayBtn = document.getElementById('csVideoPlayBtn');
const csVideoPlaceholder = document.getElementById('csVideoPlaceholder');

if (csVideo && csVideoPlayBtn) {
  csVideoPlayBtn.addEventListener('click', () => {
    csVideo.play();
    csVideoPlayBtn.classList.add('hidden');
    csVideo.setAttribute('controls', '');
  });

  csVideo.addEventListener('pause', () => {
    if (csVideo.currentTime > 0 && !csVideo.ended) return; // paused mid-play, keep controls
  });

  csVideo.addEventListener('error', () => {
    csVideoPlayBtn.classList.add('hidden');
    csVideo.style.display = 'none';
    if (csVideoPlaceholder) csVideoPlaceholder.classList.remove('hidden');
  });

  // If video has no valid source at all, trigger placeholder immediately
  if (!csVideo.querySelector('source') || !csVideo.querySelector('source').getAttribute('src')) {
    csVideoPlayBtn.classList.add('hidden');
    csVideo.style.display = 'none';
    if (csVideoPlaceholder) csVideoPlaceholder.classList.remove('hidden');
  }
}

/* ─────────────────────────────────────
   6. GALLERY LIGHTBOX
───────────────────────────────────── */
const galleryItems   = document.querySelectorAll('.cs-gallery-item');
const lightbox        = document.getElementById('csLightbox');
const lightboxImg     = document.getElementById('csLightboxImg');
const lightboxClose   = document.getElementById('csLightboxClose');
const lightboxPrev    = document.getElementById('csLightboxPrev');
const lightboxNext    = document.getElementById('csLightboxNext');

let galleryImages = [];
let currentImageIndex = 0;

if (galleryItems.length && lightbox) {
  galleryItems.forEach((item, idx) => {
    const img = item.querySelector('.cs-gallery-img');
    if (img && img.style.display !== 'none') {
      galleryImages.push(img.src);
    }

    item.addEventListener('click', () => {
      if (!img || img.style.display === 'none') return; // skip broken images
      currentImageIndex = galleryImages.indexOf(img.src);
      openLightbox(currentImageIndex);
    });
  });

  function openLightbox(idx) {
    if (!galleryImages.length) return;
    currentImageIndex = idx;
    lightboxImg.src = galleryImages[currentImageIndex];
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showImage(idx) {
    currentImageIndex = ((idx % galleryImages.length) + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev)  lightboxPrev.addEventListener('click', () => showImage(currentImageIndex - 1));
  if (lightboxNext)  lightboxNext.addEventListener('click', () => showImage(currentImageIndex + 1));

  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  showImage(currentLang === 'ar' ? currentImageIndex + 1 : currentImageIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentLang === 'ar' ? currentImageIndex - 1 : currentImageIndex + 1);
  });
}

/* ─────────────────────────────────────
   7. MOBILE MENU (shared component)
───────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.querySelectorAll('.mobile-link').forEach(l => {
    l.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ─────────────────────────────────────
   8. PAGE LOAD FADE-IN
───────────────────────────────────── */
document.documentElement.style.opacity    = '0';
document.documentElement.style.transition = 'opacity 0.5s ease';
window.addEventListener('load', () => {
  requestAnimationFrame(() => { document.documentElement.style.opacity = '1'; });
});
