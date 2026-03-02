/* =============================================
   SMILECRAFT DENTAL — JAVASCRIPT
   ============================================= */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- Mobile hamburger ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ---- Hero Particles ----
const particleContainer = document.getElementById('hero-particles');
if (particleContainer) {
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 60 + 10;
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 12;
    const delay = Math.random() * 15;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
      opacity: ${Math.random() * 0.15 + 0.03};
    `;
    particleContainer.appendChild(p);
  }
}

// ---- Scroll Reveal (AOS-lite) ----
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-active');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  elements.forEach(el => observer.observe(el));
}
initScrollReveal();

// ---- Counter animation ----
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

const countersObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.astat-num').forEach(num => {
        if (!num.dataset.counted) {
          num.dataset.counted = true;
          animateCounter(num);
        }
      });
      countersObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const aboutSection = document.querySelector('.about');
if (aboutSection) countersObserver.observe(aboutSection);

// ---- Gallery Tabs ----
const gtabs = document.querySelectorAll('.gtab');
const baCads = document.querySelectorAll('.ba-card');

gtabs.forEach(tab => {
  tab.addEventListener('click', () => {
    gtabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    baCads.forEach(card => {
      const cats = card.dataset.category || '';
      if (filter === 'all' || cats.includes(filter)) {
        card.style.display = '';
        setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => { card.style.display = 'none'; }, 300);
      }
    });
  });
});

// ---- Testimonials Carousel ----
const track = document.getElementById('testi-track');
const prevBtn = document.getElementById('testi-prev');
const nextBtn = document.getElementById('testi-next');
const dotsContainer = document.getElementById('testi-dots');

let currentSlide = 0;
const cards = track ? track.querySelectorAll('.testi-card') : [];
const totalCards = cards.length;
let slidesVisible = 3;

function getSlidesVisible() {
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function buildDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  const total = Math.ceil(totalCards / slidesVisible);
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.dataset.index = i;
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function updateDots() {
  document.querySelectorAll('.testi-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function goToSlide(n) {
  slidesVisible = getSlidesVisible();
  const max = Math.max(0, Math.ceil(totalCards / slidesVisible) - 1);
  currentSlide = Math.max(0, Math.min(n, max));
  const cardWidth = cards[0] ? cards[0].offsetWidth + 24 : 0;
  track.style.transform = `translateX(-${currentSlide * slidesVisible * cardWidth}px)`;
  updateDots();
}

function nextSlide() {
  const max = Math.ceil(totalCards / slidesVisible) - 1;
  goToSlide(currentSlide >= max ? 0 : currentSlide + 1);
}
function prevSlide() {
  const max = Math.ceil(totalCards / slidesVisible) - 1;
  goToSlide(currentSlide <= 0 ? max : currentSlide - 1);
}

if (prevBtn) prevBtn.addEventListener('click', prevSlide);
if (nextBtn) nextBtn.addEventListener('click', nextSlide);
window.addEventListener('resize', () => {
  slidesVisible = getSlidesVisible();
  buildDots();
  goToSlide(0);
});

slidesVisible = getSlidesVisible();
buildDots();

// Auto-play testimonials
let autoPlay = setInterval(nextSlide, 4500);
if (track) {
  track.addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.addEventListener('mouseleave', () => { autoPlay = setInterval(nextSlide, 4500); });
}

// ---- FAQ Accordion ----
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    document.querySelectorAll('.faq-q').forEach(b => b.setAttribute('aria-expanded', 'false'));
    // Open clicked if was closed
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ---- Appointment Form ----
const apptForm = document.getElementById('appt-form');
const formSuccess = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

if (apptForm) {
  apptForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Sending…';
    setTimeout(() => {
      apptForm.style.display = 'none';
      formSuccess.removeAttribute('hidden');
    }, 1500);
  });
}

// ---- Back to Top ----
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (backToTop) {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }
});
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- Smooth Active Nav Link Highlight ----
const sections = document.querySelectorAll('section[id]');
const navLinkItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkItems.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'white';
        }
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(section => sectionObserver.observe(section));

// ---- Service Cards hover enhancement ----
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.zIndex = '2';
  });
  card.addEventListener('mouseleave', () => {
    card.style.zIndex = '';
  });
});

// ---- Set today's date as default min for appointment ----
const apptDateInput = document.getElementById('appt-date');
if (apptDateInput) {
  const today = new Date().toISOString().split('T')[0];
  apptDateInput.min = today;
  apptDateInput.value = '';
}

console.log('%c🦷 SmileCraft Dental Website Loaded', 'color:#1a6fc4;font-size:1.2rem;font-weight:bold;');
