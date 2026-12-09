/* ═══════════════════════════════════════════
   CICAD AFRICA — JavaScript principal v2.0
   Ingénierie Comptable — De la donnée à la performance
═══════════════════════════════════════════ */
'use strict';

/* ── HERO SLIDESHOW ── */
(function() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  let current = 0;
  let dotsWrap = null;

  // Create dots
  const hero = document.querySelector('.hero');
  if (hero) {
    dotsWrap = document.createElement('div');
    dotsWrap.className = 'hero-dots';
    dotsWrap.setAttribute('aria-label', 'Diaporama — navigation');
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Image ${i + 1}`);
      dot.addEventListener('click', () => goSlide(i));
      dotsWrap.appendChild(dot);
    });
    hero.appendChild(dotsWrap);
  }

  function goSlide(n) {
    slides[current].classList.remove('active');
    dotsWrap?.children[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap?.children[current]?.classList.add('active');
  }

  // Init first slide
  slides[0].classList.add('active');

  // Auto-play every 5s
  setInterval(() => goSlide(current + 1), 5000);
})();



/* ── NAVBAR ── */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
let menuOpen = false;

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

navToggle?.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu?.classList.toggle('open', menuOpen);
  navToggle.setAttribute('aria-expanded', String(menuOpen));
  const spans = navToggle.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(4.5px,4.5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(4.5px,-4.5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

document.querySelectorAll('.mobile-menu__link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu?.classList.remove('open');
    navToggle?.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ── ACTIVE NAV ON SCROLL ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar__link[href^="#"], .mobile-menu__link[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}, { passive: true });

/* ── SCROLL REVEAL ── */
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));
}

/* ── COUNTER ANIMATION ── */
function animateCounter(el, target, suffix = '', duration = 1800) {
  let startTime = null;
  const isDecimal = String(target).includes('.');
  function step(ts) {
    if (!startTime) startTime = ts;
    const progress = Math.min((ts - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = ease * target;
    el.textContent = (isDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = parseFloat(el.dataset.target || '0');
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));
window.observeCounters = function(root) {
  (root || document).querySelectorAll('[data-counter]').forEach(function(el) { counterObserver.observe(el); });
};

/* ── KPI BAR ANIMATION ── */
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const bars = e.target.querySelectorAll('.kpi-showcase__bar-fill[data-width]');
      bars.forEach((bar, i) => {
        setTimeout(() => {
          bar.style.width = bar.dataset.width + '%';
        }, i * 120);
      });
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.kpi-showcase').forEach(el => barObserver.observe(el));

/* ── HERO DATA PANEL — mini chart ── */
function drawMiniChart() {
  const svg = document.getElementById('mini-chart-svg');
  if (!svg) return;
  const data = [38, 52, 45, 61, 58, 72, 68, 84, 79, 88, 82, 95];
  const w = 340, h = 56;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 8) - 4;
    return `${x},${y}`;
  }).join(' ');
  svg.innerHTML = `
    <defs>
      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10B981" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <polyline points="${points}" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="0,${h} ${points} ${w},${h}" fill="url(#chartGrad)"/>
  `;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
}
drawMiniChart();

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

/* ── CONTACT FORM — EmailJS ── */
const EJS_PUBLIC_KEY  = 'ff27_wxIsbETgK-ZM';
const EJS_SERVICE_ID  = 'service_0ndr4dp';
const EJS_TEMPLATE_ID = 'template_kj9am8b';

if (typeof emailjs !== 'undefined') {
  emailjs.init(EJS_PUBLIC_KEY);
}

const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn-submit');
  const getData = id => (document.getElementById(id)?.value || '').trim();
  const name    = getData('c-name');
  const company = getData('c-company');
  const email   = getData('c-email');
  const phone   = getData('c-phone');
  const service = getData('c-service');
  const message = getData('c-message');
  if (!name || !email || !message) { showToast('Renseignez les champs obligatoires (*).', 'err'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Email invalide.', 'err'); return; }
  const origHTML = btn.innerHTML;
  btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> Envoi…';
  btn.disabled = true;
  const params = { from_name: name, company, from_email: email, phone: phone || 'Non renseigné', service: service || 'Non précisé', message, reply_to: email };
  try {
    if (typeof emailjs !== 'undefined') {
      await emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_ID, params);
      btn.innerHTML = '✓ Demande envoyée';
      btn.style.background = 'var(--green)';
      showToast('Votre demande a bien été envoyée. Nous vous répondrons sous 24h.', 'ok');
      contactForm.reset();
    } else {
      const body = `Nom: ${name}\nEntreprise: ${company}\nEmail: ${email}\nTél: ${phone}\nService: ${service}\n\nMessage:\n${message}`;
      window.location.href = `mailto:cicadafrica@gmail.com?subject=${encodeURIComponent('[CICAD AFRICA] Demande de ' + name)}&body=${encodeURIComponent(body)}`;
      btn.innerHTML = origHTML;
      btn.disabled = false;
      showToast('Client mail ouvert (EmailJS non encore configuré).', '');
    }
  } catch (err) {
    const body = `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    window.location.href = `mailto:cicadafrica@gmail.com?subject=Demande depuis le site&body=${encodeURIComponent(body)}`;
    btn.innerHTML = origHTML;
    btn.disabled = false;
    showToast('Erreur d\'envoi — client mail ouvert.', 'err');
  }
  setTimeout(() => { btn.innerHTML = origHTML; btn.style.background = ''; btn.disabled = false; }, 5000);
});

/* ── TOAST ── */
function showToast(msg, type = '') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'toast' + (type ? ' toast--' + type : '');
  requestAnimationFrame(() => { requestAnimationFrame(() => el.classList.add('show')); });
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 5000);
}
window.showToast = showToast;

/* ── TICKER ── */
const ticker = document.getElementById('ticker-track');
if (ticker) ticker.innerHTML += ticker.innerHTML;

/* ── TABS (Formations) ── */
document.querySelectorAll('.tabs__btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.dataset.tab;
    const container = btn.closest('.tabs');
    container?.querySelectorAll('.tabs__btn').forEach(b => b.classList.toggle('tabs__btn--active', b === btn));
    container?.querySelectorAll('.tabs__panel').forEach(p => p.classList.toggle('tabs__panel--active', p.id === panel));
  });
});

/* ── BACK TO TOP ── */
const backBtn = document.getElementById('back-top');
if (backBtn) {
  window.addEventListener('scroll', () => {
    backBtn.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
