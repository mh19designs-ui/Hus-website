/* ═══════════════════════════════════════════════════════
   HUS. AGENCY — js/script.js
   Arabic-first bilingual site (AR default → EN switch)
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────
   1. LANGUAGE SYSTEM  (Arabic = default)
───────────────────────────────────── */
let currentLang = localStorage.getItem('husLang') || 'ar';

const uiLabels = {
  sending:  { ar: 'جارٍ الإرسال…', en: 'Sending…' },
  sent:     { ar: '✓ تم الإرسال!', en: '✓ Message sent!' },
  sendBtn:  { ar: 'إرسال الرسالة', en: 'Send Message' },
  title:    { ar: 'HUS. وكالة',    en: 'HUS. Agency'  },
};

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('husLang', lang);

  const html = document.documentElement;
  html.lang = lang;
  html.dir  = lang === 'ar' ? 'rtl' : 'ltr';

  /* ── Swap text for all [data-ar] / [data-en] elements ── */
  document.querySelectorAll('[data-ar]').forEach(el => {
    const val = el.getAttribute('data-' + lang);
    if (val !== null) el.textContent = val;
  });

  /* ── Input placeholders ── */
  document.querySelectorAll('[data-placeholder-ar]').forEach(el => {
    el.placeholder = el.getAttribute('data-placeholder-' + lang) || '';
  });

  /* ── Select options ── */
  document.querySelectorAll('select option[data-ar]').forEach(opt => {
    const val = opt.getAttribute('data-' + lang);
    if (val) opt.textContent = val;
  });

  /* ── Headline blocks ── */
  document.querySelectorAll('.lang-content-ar').forEach(el => {
    el.style.display = lang === 'ar' ? '' : 'none';
  });
  document.querySelectorAll('.lang-content-en').forEach(el => {
    el.style.display = lang === 'en' ? '' : 'none';
  });

  /* ── Toggle buttons state ── */
  document.querySelectorAll('.lang-toggle').forEach(btn => {
    const arSpan = btn.querySelector('.lang-ar');
    const enSpan = btn.querySelector('.lang-en');
    if (arSpan) arSpan.classList.toggle('active', lang === 'ar');
    if (enSpan) enSpan.classList.toggle('active', lang === 'en');
  });

  /* ── Page title ── */
  document.title = uiLabels.title[lang];

  /* ── Re-run hero line animation for new headline ── */
  setTimeout(revealHeroLines, 50);
}

function toggleLanguage() {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
}

document.querySelectorAll('#langToggle, #langToggleMobile').forEach(btn => {
  if (btn) btn.addEventListener('click', toggleLanguage);
});

/* ─────────────────────────────────────
   2. CUSTOM CURSOR
───────────────────────────────────── */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  if (cursor) { cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px'; }
});

(function tickFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  if (cursorFollower) {
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
  }
  requestAnimationFrame(tickFollower);
})();

function cursorExpand() {
  if (cursor)         { cursor.style.width = '16px'; cursor.style.height = '16px'; }
  if (cursorFollower) { cursorFollower.style.width = '56px'; cursorFollower.style.height = '56px'; cursorFollower.style.opacity = '0.4'; }
}
function cursorShrink() {
  if (cursor)         { cursor.style.width = '8px';  cursor.style.height = '8px'; }
  if (cursorFollower) { cursorFollower.style.width = '36px'; cursorFollower.style.height = '36px'; cursorFollower.style.opacity = '1'; }
}
document.querySelectorAll('a, button, .project-card, .sdot, select, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', cursorExpand);
  el.addEventListener('mouseleave', cursorShrink);
});

/* ─────────────────────────────────────
   3. NAV scroll state
───────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ─────────────────────────────────────
   4. MOBILE MENU
───────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function toggleMenu(forceClose) {
  const open = forceClose ? false : !mobileMenu.classList.contains('open');
  mobileMenu.classList.toggle('open', open);
  hamburger.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

if (hamburger) hamburger.addEventListener('click', () => toggleMenu());
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => toggleMenu(true)));

/* ─────────────────────────────────────
   5. HERO HEADLINE — stagger
───────────────────────────────────── */
function revealHeroLines() {
  // Reset all lines
  document.querySelectorAll('.hero-headline .line').forEach(l => {
    l.style.opacity   = '0';
    l.style.transform = 'translateY(50px)';
    l.style.transition = '';
  });

  // Animate the visible headline block
  const active = currentLang === 'ar'
    ? document.querySelector('.lang-content-ar')
    : document.querySelector('.lang-content-en');

  if (!active) return;

  active.querySelectorAll('.line').forEach((line, i) => {
    setTimeout(() => {
      line.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)';
      line.style.opacity    = '1';
      line.style.transform  = 'translateY(0)';
    }, 200 + i * 130);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', revealHeroLines);
} else {
  requestAnimationFrame(() => requestAnimationFrame(revealHeroLines));
}

/* ─────────────────────────────────────
   6. SCROLL REVEAL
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
   7. STAT COUNTERS
───────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const start  = performance.now();
  const dur    = 1800;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round((1 - Math.pow(2, -10 * p)) * target);
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

let countersTriggered = false;
const statsSection = document.querySelector('.stats');
if (statsSection) {
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !countersTriggered) {
      countersTriggered = true;
      document.querySelectorAll('.stat-number').forEach(animateCounter);
    }
  }, { threshold: 0.4 }).observe(statsSection);
}

/* ─────────────────────────────────────
   8. CLIENT CARDS — native links, no modal needed
   (cards are real <a> tags; tilt effect wired in section 12)
───────────────────────────────────── */

/* ─────────────────────────────────────
   9. TESTIMONIAL SLIDER
───────────────────────────────────── */
const sliderTrack = document.getElementById('testimonialTrack');
if (sliderTrack) {
  const cards = sliderTrack.querySelectorAll('.testimonial-card');
  const dots  = document.querySelectorAll('.sdot');
  const prev  = document.getElementById('prevBtn');
  const next  = document.getElementById('nextBtn');
  let cur = 0, timer = null;

  function goTo(idx) {
    cur = ((idx % cards.length) + cards.length) % cards.length;
    sliderTrack.style.transform = `translateX(${currentLang === 'ar' ? '' : '-'}${cur * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === cur));
  }
  function resetAuto() { clearInterval(timer); timer = setInterval(() => goTo(cur + 1), 5000); }

  if (prev) prev.addEventListener('click', () => { goTo(cur - 1); resetAuto(); });
  if (next) next.addEventListener('click', () => { goTo(cur + 1); resetAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetAuto(); }));

  let tx0 = 0;
  sliderTrack.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
  sliderTrack.addEventListener('touchend',   e => {
    const diff = tx0 - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) { goTo(diff > 0 ? cur + 1 : cur - 1); resetAuto(); }
  }, { passive: true });

  resetAuto();
}

/* ─────────────────────────────────────
   10. MARQUEE — pause on hover
───────────────────────────────────── */
const heroMarquee = document.querySelector('.hero-marquee');
if (heroMarquee) {
  heroMarquee.addEventListener('mouseenter', () => {
    document.querySelectorAll('.marquee-track').forEach(t => t.style.animationPlayState = 'paused');
  });
  heroMarquee.addEventListener('mouseleave', () => {
    document.querySelectorAll('.marquee-track').forEach(t => t.style.animationPlayState = 'running');
  });
}

/* ─────────────────────────────────────
   11. CONTACT FORM
───────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const nameEl  = contactForm.querySelector('#name');
    const emailEl = contactForm.querySelector('#email');
    const msgEl   = contactForm.querySelector('#message');
    const btn     = contactForm.querySelector('[type="submit"]');
    const btnText = btn.querySelector('.btn-text');
    const btnArrow = btn.querySelector('.btn-arrow');
    const lang    = currentLang;

    if (!nameEl.value.trim())  { shakeEl(nameEl);  nameEl.focus();  return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) { shakeEl(emailEl); emailEl.focus(); return; }
    if (!msgEl.value.trim())   { shakeEl(msgEl);   msgEl.focus();   return; }

    btn.disabled = true;
    if (btnText)  btnText.textContent = uiLabels.sending[lang];
    if (btnArrow) btnArrow.style.opacity = '0';

    /* Replace with real API (Formspree / EmailJS / Netlify Forms) */
    setTimeout(() => {
      btn.style.background = 'transparent';
      btn.style.color = 'var(--grey)';
      btn.style.borderColor = 'var(--border)';
      if (btnText) btnText.textContent = uiLabels.sent[lang];

      setTimeout(() => {
        contactForm.reset();
        btn.disabled = false;
        btn.style.background = btn.style.color = btn.style.borderColor = '';
        if (btnText)  btnText.textContent = uiLabels.sendBtn[lang];
        if (btnArrow) btnArrow.style.opacity = '1';
      }, 3200);
    }, 1400);
  });
}

function shakeEl(el) {
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
  el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true });
  el.style.borderColor = '#666';
  setTimeout(() => { el.style.borderColor = ''; }, 800);
}

/* ─────────────────────────────────────
   12. PROJECT CARD TILT
───────────────────────────────────── */
document.querySelectorAll('.project-inner').forEach(inner => {
  inner.addEventListener('mousemove', e => {
    const r  = inner.getBoundingClientRect();
    const rx = ((e.clientY - r.top)  / r.height - 0.5) * -5;
    const ry = ((e.clientX - r.left) / r.width  - 0.5) *  5;
    inner.style.transform  = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.01,1.01,1.01)`;
    inner.style.transition = 'transform 0.08s ease, border-color 0.4s, box-shadow 0.4s';
  });
  inner.addEventListener('mouseleave', () => {
    inner.style.transform  = '';
    inner.style.transition = 'transform 0.5s ease, border-color 0.4s, box-shadow 0.4s';
  });
});

/* ─────────────────────────────────────
   13. MOUSE PARALLAX — sparks
───────────────────────────────────── */
const sparks = document.querySelectorAll('.star-spark');
window.addEventListener('mousemove', e => {
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx, dy = (e.clientY - cy) / cy;
  sparks.forEach((s, i) => {
    const d = (i + 1) * 16;
    s.style.transform = `translate(${dx * d}px, ${dy * d}px)`;
  });
}, { passive: true });

/* ─────────────────────────────────────
   14. SMOOTH ANCHOR LINKS
───────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ─────────────────────────────────────
   15. ACTIVE NAV LINKS
───────────────────────────────────── */
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  document.querySelectorAll('section[id]').forEach(section => {
    if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(l => l.classList.toggle('active-nav', l.getAttribute('href') === '#' + section.id));
    }
  });
}, { passive: true });

/* ─────────────────────────────────────
   16. PAGE LOAD FADE-IN + init language
───────────────────────────────────── */
document.documentElement.style.opacity    = '0';
document.documentElement.style.transition = 'opacity 0.5s ease';

window.addEventListener('load', () => {
  applyLanguage(currentLang); // apply saved or default Arabic
  requestAnimationFrame(() => {
    document.documentElement.style.opacity = '1';
  });
});

/* ─────────────────────────────────────
   17. FOOTER GLITCH EFFECT
───────────────────────────────────── */
const footerBigLogo = document.querySelector('.footer-big-logo');
if (footerBigLogo) footerBigLogo.setAttribute('data-text', footerBigLogo.textContent.trim());
