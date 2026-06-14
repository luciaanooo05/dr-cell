/* =============================================
   DOCTOR CELL – script.js
   ============================================= */

// ---- HEADER: añadir clase .scrolled al hacer scroll ----
const header = document.getElementById('header');
function handleScroll() {
  if (window.scrollY > 30) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();


// ---- NAV MOBILE: toggle menú ----
const navToggle  = document.getElementById('navToggle');
const navMenu    = document.getElementById('navMenu');
const navLinks   = document.querySelectorAll('.nav-link');

function closeMenu() {
  navMenu.classList.remove('open');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Cerrar menú al hacer click fuera
document.addEventListener('click', (e) => {
  if (navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)) {
    closeMenu();
  }
});


// ---- SMOOTH SCROLL para anclas ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


// ---- INTERSECTION OBSERVER: animación de entrada para service cards ----
const serviceCards = document.querySelectorAll('.service-card');

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay) || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      cardObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

serviceCards.forEach(card => cardObserver.observe(card));


// ---- DUPLICAR tarjetas de reseñas para scroll infinito ----
const reviewsTrack = document.getElementById('reviewsTrack');
if (reviewsTrack) {
  const cards = reviewsTrack.innerHTML;
  reviewsTrack.innerHTML = cards + cards; // duplicar para loop continuo
}


// ---- ACTIVE NAV LINK según sección visible ----
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');

function setActiveNavLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinksAll.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', setActiveNavLink, { passive: true });


// ---- FAQ: cerrar otros items abiertos ----
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      faqItems.forEach(other => {
        if (other !== item && other.open) {
          other.open = false;
        }
      });
    }
  });
});


// ---- PAUSA de animación de reseñas en touch ----
if (reviewsTrack) {
  let touchStartX = 0;
  reviewsTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    reviewsTrack.style.animationPlayState = 'paused';
  }, { passive: true });
  reviewsTrack.addEventListener('touchend', () => {
    reviewsTrack.style.animationPlayState = 'running';
  }, { passive: true });
}


// ---- LAZY IFRAME: cargar mapa solo cuando sea visible ----
const mapIframe = document.querySelector('.map-container iframe');
if (mapIframe && 'IntersectionObserver' in window) {
  const src = mapIframe.getAttribute('src');
  mapIframe.removeAttribute('src');
  const mapObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      mapIframe.setAttribute('src', src);
      mapObserver.disconnect();
    }
  }, { threshold: 0.1 });
  mapObserver.observe(mapIframe);
}


// ---- HELPER: smooth reveal on scroll para secciones generales ----
const revealEls = document.querySelectorAll(
  '.about-card, .about-text, .stat-item, .contact-item, .review-card'
);
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  revealObserver.observe(el);
});


// ---- WHATSAPP FLOAT: mostrar tooltip en mobile tras 3 seg ----
const waFloat = document.querySelector('.wa-float');
if (waFloat && window.innerWidth < 768) {
  setTimeout(() => {
    const tooltip = waFloat.querySelector('.wa-tooltip');
    if (tooltip) {
      tooltip.style.opacity = '1';
      setTimeout(() => { tooltip.style.opacity = '0'; }, 2500);
    }
  }, 3000);
}


// ---- LOG ----
console.log('%c🩺 Doctor Cell – Web cargada correctamente', 'color: #60A5FA; font-weight: bold; font-size: 14px;');