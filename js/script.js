/* =============================================
   WISNU KOMARA AGUNG — PORTFOLIO SCRIPT
   ============================================= */

// ── Navbar scroll behavior ──────────────────
const navbar = document.getElementById('navbar');

function handleNavScroll() {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

// ── Active nav link on scroll ───────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveNav() {
  const scrollPos = window.scrollY + 100;
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });

// ── Mobile hamburger menu ────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
  document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navMenu.classList.contains('open')) {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── Scroll reveal animation ──────────────────
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings in the same parent container
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
      const index = siblings.indexOf(entry.target);
      const delay = Math.min(index * 80, 400);

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ── Typed text animation ─────────────────────
const typedEl = document.getElementById('typedText');
const words = ['Fullstack Developer', 'Web Developer', 'Laravel Developer', 'Problem Solver'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
  if (!typedEl) return;

  const currentWord = words[wordIndex];
  const speed = isDeleting ? 60 : 110;

  if (!isDeleting) {
    typedEl.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeWriter, 2000);
      return;
    }
  } else {
    typedEl.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeWriter, speed);
}
setTimeout(typeWriter, 800);

// ── Counter animation ────────────────────────
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }

  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

// ── Project filter ───────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const categories = card.dataset.category || '';

      if (filter === 'all' || categories.includes(filter)) {
        card.classList.remove('hidden');
        // Re-trigger reveal if already visible
        setTimeout(() => card.classList.add('visible'), 10);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── Back to top button ───────────────────────
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Footer year ──────────────────────────────
const footerYear = document.getElementById('footerYear');
if (footerYear) footerYear.textContent = new Date().getFullYear();

// ── Contact form validation ──────────────────
const contactForm = document.getElementById('contactForm');

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(`${fieldId}Error`);
  if (field) field.classList.add('error');
  if (error) error.textContent = message;
}

function clearError(fieldId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(`${fieldId}Error`);
  if (field) field.classList.remove('error');
  if (error) error.textContent = '';
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (contactForm) {
  // Clear error on input
  ['name', 'email', 'subject', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => clearError(id));
    }
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    let valid = true;

    if (!name) {
      showError('name', 'Name is required.');
      valid = false;
    }
    if (!email) {
      showError('email', 'Email is required.');
      valid = false;
    } else if (!validateEmail(email)) {
      showError('email', 'Please enter a valid email address.');
      valid = false;
    }
    if (!subject) {
      showError('subject', 'Subject is required.');
      valid = false;
    }
    if (!message) {
      showError('message', 'Message is required.');
      valid = false;
    } else if (message.length < 20) {
      showError('message', 'Message must be at least 20 characters.');
      valid = false;
    }

    if (valid) {
      const submitBtn = contactForm.querySelector('[type="submit"]');
      const submitText = document.getElementById('submitText');

      submitBtn.disabled = true;
      submitText.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      // Simulate — no backend connected
      setTimeout(() => {
        submitBtn.disabled = false;
        submitText.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        contactForm.reset();

        // Show inline success message
        const note = contactForm.querySelector('.form-note');
        const original = note.innerHTML;
        note.style.color = '#34D399';
        note.innerHTML = '<i class="fas fa-check-circle"></i> Your message has been recorded. Please follow up via email or WhatsApp for a faster response.';
        setTimeout(() => {
          note.style.color = '';
          note.innerHTML = original;
        }, 6000);
      }, 1200);
    }
  });
}

// ── Smooth scroll for anchor links ──────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Project screenshots slider & lightbox ───
const PROJECT_IMG_DIR = 'assets/images/projects/';
const lightbox = document.getElementById('imageLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let activeGallery = [];
let activeGalleryCaption = '';
let activeGalleryIndex = 0;

function resolveProjectImagePath(entry) {
  const clean = entry.trim();
  if (!clean) return '';
  if (clean.includes('/') || clean.startsWith('http')) return clean;
  return `${PROJECT_IMG_DIR}${clean}`;
}

function updateLightboxView() {
  if (!lightboxImg || activeGallery.length === 0) return;
  const src = activeGallery[activeGalleryIndex];
  lightboxImg.src = src;
  lightboxImg.alt = activeGalleryCaption || 'Project screenshot';
  if (lightboxCaption) lightboxCaption.textContent = activeGalleryCaption || '';

  const hasMultiple = activeGallery.length > 1;
  if (lightboxCounter) {
    lightboxCounter.textContent = hasMultiple
      ? `${activeGalleryIndex + 1} / ${activeGallery.length}`
      : '';
    lightboxCounter.style.display = hasMultiple ? 'inline-flex' : 'none';
  }
  if (lightboxPrev) lightboxPrev.style.display = hasMultiple ? 'flex' : 'none';
  if (lightboxNext) lightboxNext.style.display = hasMultiple ? 'flex' : 'none';
}

function openLightbox(images, startIndex, caption) {
  if (!lightbox || !images.length) return;
  activeGallery = images;
  activeGalleryCaption = caption || '';
  activeGalleryIndex = startIndex || 0;
  updateLightboxView();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function stepLightbox(delta) {
  if (activeGallery.length <= 1) return;
  activeGalleryIndex = (activeGalleryIndex + delta + activeGallery.length) % activeGallery.length;
  updateLightboxView();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function probeImage(src) {
  return new Promise(resolve => {
    const test = new Image();
    test.onload = () => resolve(src);
    test.onerror = () => resolve(null);
    test.src = src;
  });
}

function initProjectGallery(thumb) {
  const img = thumb.querySelector('.project-img');
  if (!img) return;

  const rawList = thumb.dataset.images || img.getAttribute('src') || '';
  const candidates = rawList.split(',').map(resolveProjectImagePath).filter(Boolean);
  if (candidates.length === 0) return;

  const caption = img.alt || 'Project screenshot';
  let loadedImages = [];
  let currentIndex = 0;
  let counterEl = null;
  let dotButtons = [];

  function setSlide(index) {
    if (loadedImages.length === 0) return;
    currentIndex = (index + loadedImages.length) % loadedImages.length;
    img.classList.remove('loaded');
    requestAnimationFrame(() => {
      img.src = loadedImages[currentIndex];
      img.classList.add('loaded');
    });
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${loadedImages.length}`;
    }
    dotButtons.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function setupSliderControls() {
    if (loadedImages.length <= 1) return;
    thumb.classList.add('has-slider');

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'slider-btn slider-prev';
    prevBtn.setAttribute('aria-label', 'Previous screenshot');
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setSlide(currentIndex - 1);
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'slider-btn slider-next';
    nextBtn.setAttribute('aria-label', 'Next screenshot');
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setSlide(currentIndex + 1);
    });

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'slider-dots';
    dotsWrap.setAttribute('aria-label', 'Screenshot navigation');
    dotButtons = loadedImages.map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `slider-dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `View screenshot ${i + 1}`);
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        setSlide(i);
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    counterEl = document.createElement('div');
    counterEl.className = 'slider-counter';
    counterEl.textContent = `1 / ${loadedImages.length}`;

    thumb.appendChild(prevBtn);
    thumb.appendChild(nextBtn);
    thumb.appendChild(dotsWrap);
    thumb.appendChild(counterEl);

    // Swipe support on mobile
    let touchStartX = 0;
    thumb.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    thumb.addEventListener('touchend', (e) => {
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) > 40) {
        setSlide(currentIndex + (deltaX < 0 ? 1 : -1));
      }
    }, { passive: true });
  }

  // Probe candidates and keep only images that exist
  Promise.all(candidates.map(probeImage)).then(results => {
    loadedImages = results.filter(Boolean);
    if (loadedImages.length === 0) {
      img.style.display = 'none';
      return;
    }

    thumb.classList.add('has-image');
    img.src = loadedImages[0];
    img.classList.add('loaded');
    setupSliderControls();

    img.addEventListener('click', () => {
      openLightbox(loadedImages, currentIndex, caption);
    });
  });
}

document.querySelectorAll('.project-thumbnail').forEach(initProjectGallery);

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Swipe support in lightbox
  let lbTouchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    lbTouchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const deltaX = e.changedTouches[0].screenX - lbTouchStartX;
    if (Math.abs(deltaX) > 40) {
      stepLightbox(deltaX < 0 ? 1 : -1);
    }
  }, { passive: true });
}
document.addEventListener('keydown', (e) => {
  if (!lightbox || !lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') stepLightbox(-1);
  if (e.key === 'ArrowRight') stepLightbox(1);
});
