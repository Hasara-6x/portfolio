/* =============================================
   HASARA DE SILVA — PORTFOLIO
   script.js
   ============================================= */

/* ------------------------------------------
   1. NAVBAR — sticky + active link highlight
------------------------------------------ */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Sticky style
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // Scroll-to-top button
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);

  // Active nav link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

/* ------------------------------------------
   2. MOBILE MENU
------------------------------------------ */
const navToggle  = document.getElementById('nav-toggle');
const navLinksEl = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

// Close on link click
navLinksEl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinksEl.classList.remove('open');
  });
});


/* ------------------------------------------
   3. TYPING ANIMATION (hero subtitle)
------------------------------------------ */
const phrases = [
  'Web Developer',
  'IT Student',
  'UI/UX Enthusiast',
  'Problem Solver',
  'Open-Source Fan'
];
const typingEl = document.getElementById('typing-text');
let phraseIdx = 0, charIdx = 0, deleting = false;

function type() {
  const currentPhrase = phrases[phraseIdx];

  if (!deleting) {
    typingEl.textContent = currentPhrase.slice(0, ++charIdx);
    if (charIdx === currentPhrase.length) {
      deleting = true;
      return setTimeout(type, 1800);
    }
  } else {
    typingEl.textContent = currentPhrase.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(type, deleting ? 60 : 100);
}

type();


/* ------------------------------------------
   4. FADE-IN ON SCROLL (Intersection Observer)
------------------------------------------ */
const fadeEls = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Respect --delay CSS custom property if set
        const delay = getComputedStyle(entry.target).getPropertyValue('--delay') || '0s';
        entry.target.style.transitionDelay = delay;
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

fadeEls.forEach(el => fadeObserver.observe(el));


/* ------------------------------------------
   5. SKILL BAR ANIMATION
------------------------------------------ */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pct = entry.target.getAttribute('data-pct');
        entry.target.style.width = `${pct}%`;
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

skillFills.forEach(fill => skillObserver.observe(fill));


/* ------------------------------------------
   6. SCROLL TO TOP BUTTON
------------------------------------------ */
const scrollTopBtn = document.getElementById('scroll-top');

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ------------------------------------------
   7. CONTACT FORM (front-end only)
------------------------------------------ */
const form        = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Simple validation
  const inputs = form.querySelectorAll('input, textarea');
  let valid = true;

  inputs.forEach(input => {
    input.style.borderColor = '';
    if (!input.value.trim()) {
      input.style.borderColor = 'rgba(239,68,68,0.6)';
      valid = false;
    }
  });

  if (!valid) return;

  // Simulate send
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    form.reset();
    formSuccess.classList.add('show');
    btn.disabled = false;
    btn.innerHTML = '<i class="ri-send-plane-fill"></i> Send Message';
    setTimeout(() => formSuccess.classList.remove('show'), 4000);
  }, 1000);
});


/* ------------------------------------------
   8. SMOOTH SCROLL for anchor links
------------------------------------------ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
