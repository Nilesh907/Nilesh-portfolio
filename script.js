// ===========================
// NILESH SEN — PORTFOLIO JS
// ===========================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- NAV SCROLL EFFECT ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.borderBottomColor = window.scrollY > 40 ? '#242435' : 'transparent';
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  const spans = hamburger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

function closeMobile() {
  menuOpen = false;
  mobileMenu.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => {
    s.style.transform = '';
    s.style.opacity = '';
  });
}

// ---- SMOOTH SCROLL ----
document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href) return;
  if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http:') || href.startsWith('https://')) return;
  if (href.startsWith('#')) {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeMobile();
  }
});

// ---- ACTIVE NAV HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) current = s.id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    l.style.color = l.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
});

// ---- SCROLL REVEAL SYSTEM ----
// All of this only matters visually because CSS hides these elements
// under the .js class (added at the very top of <head>). If anything
// here fails to run, the safety net below forces everything visible —
// content should never depend on JS succeeding to simply be seen.

// A .reveal element fades/rises in place; a .slide-reveal element needs
// its direction-specific class toggled instead. One helper keeps both
// systems in sync everywhere visibility gets applied.
function markVisible(el) {
  el.classList.add(el.classList.contains('slide-reveal') ? 'slide-visible' : 'visible');
}

if ('IntersectionObserver' in window) {

  // ---- single elements (.reveal, .slide-reveal) not inside a group ----
  // (group members are handled by groupObserver below so they stagger
  // together instead of each firing independently the moment 15% shows.)
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        markVisible(e.target);
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal, .slide-reveal').forEach(el => {
    if (!el.closest('.reveal-group')) revealObserver.observe(el);
  });

  // ---- orchestrated groups (.reveal-group > .reveal-item / .slide-reveal) ----
  // Each group reveals as one cascading sequence, staggered by DOM order,
  // rather than every card animating independently and at random.
  const STAGGER_STEP_MS = 70;
  const STAGGER_BASE_MS = 150; // first card ~150ms after its section starts rising, per spec
  const groupObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const items = entry.target.querySelectorAll('.reveal-item, .slide-reveal');
      items.forEach((item, i) => {
        item.style.setProperty('--stagger-delay', `${STAGGER_BASE_MS + i * STAGGER_STEP_MS}ms`);
        markVisible(item);
      });
      groupObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal-group').forEach(el => groupObserver.observe(el));

  // ---- project cards ----
  const stackObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('stack-visible');
        stackObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.project-block').forEach(card => stackObserver.observe(card));

  // ---- whole-section slide-up — the main, obvious effect ----
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('section-visible');
        sectionObserver.unobserve(e.target); // plays once, not on every scroll up/down
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('section.section-fade-slide').forEach(el => sectionObserver.observe(el));

} else {
  // No IntersectionObserver support — just show everything immediately.
  document.querySelectorAll('.reveal, .reveal-item, .slide-reveal').forEach(markVisible);
  document.querySelectorAll('.project-block').forEach(el => el.classList.add('stack-visible'));
  document.querySelectorAll('section.section-fade-slide').forEach(el => el.classList.add('section-visible'));
}

// ---- FAIL-SAFE — if something above throws or a group never intersects
// (e.g. content shorter than the trigger threshold), force everything
// visible after a short delay so nothing is ever stuck hidden. ----
setTimeout(() => {
  document.querySelectorAll('.reveal:not(.visible), .reveal-item:not(.visible)').forEach(el => el.classList.add('visible'));
  document.querySelectorAll('.slide-reveal:not(.slide-visible)').forEach(el => el.classList.add('slide-visible'));
  document.querySelectorAll('.project-block:not(.stack-visible)').forEach(el => el.classList.add('stack-visible'));
  document.querySelectorAll('section.section-fade-slide:not(.section-visible)').forEach(el => el.classList.add('section-visible'));
}, 2500);

// ---- CLOSE MOBILE MENU ON OUTSIDE CLICK ----
document.addEventListener('click', (e) => {
  if (menuOpen && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
    closeMobile();
  }
});

// ---- AUTO CURRENT YEAR ----
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---- SCROLL PROGRESS BAR ----
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? scrollTop / docHeight : 0;
  scrollProgress.style.transform = `scaleX(${pct})`;
}
if (scrollProgress) {
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();
}

// ---- HERO CURSOR SPOTLIGHT (desktop only, respects reduced motion) ----
const heroSection = document.getElementById('hero');
const heroSpotlight = document.getElementById('heroSpotlight');
if (heroSection && heroSpotlight && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
  let ticking = false;
  heroSection.addEventListener('mousemove', (e) => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const rect = heroSection.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      heroSpotlight.style.setProperty('--x', `${x}%`);
      heroSpotlight.style.setProperty('--y', `${y}%`);
      ticking = false;
    });
  });
}

// ---- HERO TYPEWRITER (cycles through role titles) ----
const typedRoleEl = document.getElementById('typedRole');
if (typedRoleEl) {
  const roles = ['Building Secure REST APIs', 'Authentication Systems', 'Database Design', 'Role-Based Access Control'];
  if (prefersReducedMotion) {
    typedRoleEl.textContent = roles[0];
  } else {
    let roleIndex = 0, charIndex = roles[0].length, deleting = true; // start by deleting the HTML default text, then type fresh
    typedRoleEl.textContent = roles[0];

    function tick() {
      const current = roles[roleIndex];
      if (deleting) {
        charIndex--;
        typedRoleEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 400);
          return;
        }
        setTimeout(tick, 40);
      } else {
        const next = roles[roleIndex];
        charIndex++;
        typedRoleEl.textContent = next.slice(0, charIndex);
        if (charIndex === next.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 70);
      }
    }
    setTimeout(tick, 1600);
  }
}

// ---- CONTACT FORM — inline validation, char counter, and a submission
// method that needs zero setup (no third-party service, no server). ----
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

function setFormState(state, message) {
  if (!contactForm) return;
  contactForm.classList.remove('form-state-loading', 'form-state-success', 'form-state-error');
  if (state) contactForm.classList.add(`form-state-${state}`);
  if (formNote) formNote.textContent = message;
}

// ---- inline field validation ----
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showFieldError(field, errorEl, message) {
  field.classList.add('input-error');
  if (errorEl) { errorEl.textContent = message; errorEl.classList.add('visible'); }
}
function clearFieldError(field, errorEl) {
  field.classList.remove('input-error');
  if (errorEl) { errorEl.textContent = ''; errorEl.classList.remove('visible'); }
}
function validateField(id) {
  const field = document.getElementById(id);
  const errorEl = document.getElementById(`${id}-error`);
  if (!field) return true;
  const value = field.value.trim();

  if (id === 'cf-name' && !value) {
    showFieldError(field, errorEl, 'Please enter your name.');
    return false;
  }
  if (id === 'cf-email') {
    if (!value) { showFieldError(field, errorEl, 'Please enter your email.'); return false; }
    if (!EMAIL_RE.test(value)) { showFieldError(field, errorEl, 'Enter a valid email address.'); return false; }
  }
  if (id === 'cf-message' && !value) {
    showFieldError(field, errorEl, 'Please enter a message.');
    return false;
  }
  clearFieldError(field, errorEl);
  return true;
}

if (contactForm) {
  ['cf-name', 'cf-email', 'cf-message'].forEach(id => {
    const field = document.getElementById(id);
    if (!field) return;
    field.addEventListener('blur', () => validateField(id));
    field.addEventListener('input', () => {
      // Once a field has an error showing, re-validate live as they fix it.
      if (field.classList.contains('input-error')) validateField(id);
    });
  });

  // ---- character counter for the message field ----
  const messageField = document.getElementById('cf-message');
  const charCounter = document.getElementById('charCounter');
  if (messageField && charCounter) {
    const MAX_CHARS = 500;
    messageField.addEventListener('input', () => {
      const len = messageField.value.length;
      charCounter.textContent = `${len} / ${MAX_CHARS}`;
      charCounter.classList.toggle('near-limit', len >= MAX_CHARS * 0.9 && len < MAX_CHARS);
      charCounter.classList.toggle('at-limit', len >= MAX_CHARS);
    });
  }

  // IMPORTANT: window.open() is called synchronously, directly inside this
  // click-triggered handler, with nothing async (no setTimeout) in between.
  // That's deliberate — browsers only allow a popup/new-tab to open without
  // being silently blocked when it happens as a direct result of a real
  // user click. Any delay in between (even a fast one) breaks that chain
  // and Chrome/Edge will block it with zero visible warning.
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameField = document.getElementById('cf-name');
    const emailField = document.getElementById('cf-email');

    const nameValid = validateField('cf-name');
    const emailValid = validateField('cf-email');
    const messageValid = validateField('cf-message');
    if (!nameValid || !emailValid || !messageValid) {
      setFormState('error', 'Please fix the highlighted fields before sending.');
      return;
    }

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=nileshsen873@gmail.com&su=${subject}&body=${body}`;
    const mailtoUrl = `mailto:nileshsen873@gmail.com?subject=${subject}&body=${body}`;

    const gmailTab = window.open(gmailUrl, '_blank');
    if (!gmailTab) {
      // Extremely rare fallback — only if the browser blocks even a
      // synchronous, click-triggered new tab.
      window.location.href = mailtoUrl;
    }
    setFormState('success', '✓ Opening Gmail with your message ready — send it from the new tab.');
  });
}

// ---- ARCHITECTURE MODAL — clean technical diagram, no flashy animation ----
document.querySelectorAll('[data-arch-trigger]').forEach(trigger => {
  const modal = document.getElementById(trigger.getAttribute('data-arch-trigger'));
  if (!modal) return;
  const closeBtn = modal.querySelector('.arch-modal-close');
  let lastFocused = null;

  function openModal() {
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modal.classList.add('arch-modal-open'));
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    modal.classList.remove('arch-modal-open');
    document.body.style.overflow = '';
    setTimeout(() => { modal.hidden = true; }, 250);
    if (lastFocused) lastFocused.focus();
  }

  trigger.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
});

// ---- MAGNETIC BUTTONS (subtle pull toward cursor, desktop only) ----
if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
  const magneticStrength = 0.25;
  const maxOffset = 6;
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      const mx = Math.max(-maxOffset, Math.min(maxOffset, relX * magneticStrength));
      const my = Math.max(-maxOffset, Math.min(maxOffset, relY * magneticStrength));
      btn.style.setProperty('--mx', `${mx}px`);
      btn.style.setProperty('--my', `${my}px`);
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.setProperty('--mx', '0px');
      btn.style.setProperty('--my', '0px');
    });
  });
}