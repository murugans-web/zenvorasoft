/* =============================================
   ZENVORA TECHNOLOGIES - Main JavaScript
   ============================================= */

// ========================
// NAVBAR – Scroll effect
// ========================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll-to-top button visibility
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }
});

// ========================
// HAMBURGER MENU
// ========================
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    // Fix accessibility: update aria-expanded
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    // Prevent body scroll when menu open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a nav link is clicked
  mobileMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu when mobile Get-Started btn is clicked
  const mobileCtaBtn = mobileMenu.querySelector('.btn');
  if (mobileCtaBtn) {
    mobileCtaBtn.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  }

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (
      mobileMenu.classList.contains('open') &&
      !navbar.contains(e.target)
    ) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// ========================
// ACTIVE NAV LINK
// ========================
(function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[href]').forEach(link => {
    const href = link.getAttribute('href');
    const isHome = (currentPage === '' || currentPage === 'index.html') && (href === 'index.html' || href === './');
    const isActive = href === currentPage || isHome;
    link.classList.toggle('active', isActive);
  });
})();

// ========================
// SCROLL TO TOP
// ========================
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========================
// SCROLL ANIMATIONS (IntersectionObserver)
// ========================
if ('IntersectionObserver' in window) {
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
} else {
  // Fallback: show all for older browsers
  document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
}

// ========================
// STAGGERED REVEAL (How We Work, Technologies)
// ========================
(function staggerReveal() {
  const groups = document.querySelectorAll('.hww-grid, .tech-grid, .tech-grid-large');
  if (!groups.length) return;
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('stagger-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  groups.forEach(g => {
    Array.from(g.children).forEach((c, i) => {
      c.classList.add('stagger-item');
      c.style.setProperty('--i', i);
    });
    g.classList.add('js-stagger');
    io.observe(g);
  });
})();

// ========================
// NAV SLIDING UNDERLINE
// ========================
(function navIndicator() {
  const list = document.querySelector('.nav-links');
  if (!list) return;
  const links = Array.from(list.querySelectorAll('.nav-link'));
  if (!links.length) return;
  const bar = document.createElement('span');
  bar.className = 'nav-indicator';
  bar.setAttribute('aria-hidden', 'true');
  list.appendChild(bar);
  list.classList.add('has-indicator');

  function moveTo(link) {
    if (!link) { bar.classList.remove('ready'); return; }
    const w = link.offsetWidth * 0.6;
    const x = link.offsetLeft + (link.offsetWidth - w) / 2;
    bar.style.width = w + 'px';
    bar.style.transform = 'translateX(' + x + 'px)';
    bar.classList.add('ready');
  }
  const active = () => list.querySelector('.nav-link.active');
  links.forEach(l => {
    l.addEventListener('mouseenter', () => moveTo(l));
    l.addEventListener('focus', () => moveTo(l));
    l.addEventListener('blur', () => moveTo(active()));
  });
  list.addEventListener('mouseleave', () => moveTo(active()));
  window.addEventListener('resize', () => moveTo(active()));
  // initial position without sliding in from the left
  bar.style.transition = 'none';
  moveTo(active());
  requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = ''; }));
})();

// ========================
// CONTACT FORM
// ========================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', handleFormSubmit);
}

function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const nameField    = form.querySelector('[name="name"]');
  const emailField   = form.querySelector('[name="email"]');
  const messageField = form.querySelector('[name="message"]');
  const submitBtn    = form.querySelector('[type="submit"]');

  let valid = true;

  // Clear previous errors
  [nameField, emailField, messageField].forEach(field => {
    if (!field) return;
    field.style.borderColor = '';
  });

  // Validate required fields
  [nameField, emailField, messageField].forEach(field => {
    if (!field) return;
    if (!field.value.trim()) {
      field.style.borderColor = '#ef4444';
      field.setAttribute('aria-invalid', 'true');
      valid = false;
    } else {
      field.removeAttribute('aria-invalid');
    }
  });

  // Validate email format
  if (emailField && emailField.value.trim() && !isValidEmail(emailField.value)) {
    emailField.style.borderColor = '#ef4444';
    emailField.setAttribute('aria-invalid', 'true');
    valid = false;
  }

  if (!valid) {
    showToast('Please fill in all required fields correctly.', 'error');
    // Focus first invalid field
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  // Disable button while "sending"
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';

  // Simulate async API call (replace with real fetch when backend is ready)
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Send Message <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="display:inline-block;vertical-align:middle;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    form.reset();
    showToast('Message sent! We\'ll get back to you soon. ✓', 'success');
  }, 1500);
}

// ========================
// EMAIL VALIDATION
// ========================
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

// ========================
// TOAST NOTIFICATION
// ========================
function showToast(message, type = 'success') {
  // Remove existing toast
  document.querySelectorAll('.toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.textContent = message;

  if (type === 'error') {
    toast.style.background = '#ef4444';
    toast.style.boxShadow = '0 8px 24px rgba(239,68,68,0.4)';
  }

  document.body.appendChild(toast);

  // Trigger animation in next paint
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));

  // Auto-dismiss after 4 s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// ========================
// NEWSLETTER SUBSCRIBE
// ========================
document.querySelectorAll('.footer-subscribe-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    if (!input) return;

    if (!input.value.trim() || !isValidEmail(input.value)) {
      input.style.borderColor = '#ef4444';
      input.setAttribute('aria-invalid', 'true');
      setTimeout(() => {
        input.style.borderColor = '';
        input.removeAttribute('aria-invalid');
      }, 2000);
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    const email = input.value;
    input.value = '';
    showToast(`Subscribed with ${email}. Thank you! ✓`);
  });
});

// Allow Enter key on newsletter input
document.querySelectorAll('.footer-input').forEach(input => {
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const btn = input.nextElementSibling;
      if (btn && btn.classList.contains('footer-subscribe-btn')) btn.click();
    }
  });
});

// ========================
// COUNT-UP ANIMATION (Stats)
// ========================
function animateCounter(el, target, suffix = '') {
  const duration = 1800;
  const step = target / (duration / 16);
  let start = 0;

  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + suffix;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    }
  }, 16);
}

const heroStatsSection = document.querySelector('.hero-stats');
if (heroStatsSection && 'IntersectionObserver' in window) {
  let counted = false;
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        heroStatsSection.querySelectorAll('.stat-number[data-target]').forEach(counter => {
          const target = parseInt(counter.dataset.target, 10);
          const suffix = counter.dataset.suffix || '';
          animateCounter(counter, target, suffix);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statsObserver.observe(heroStatsSection);
}

// ========================
// SMOOTH SCROLL for anchor links
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      const navH = navbar ? navbar.offsetHeight : 70;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ========================
// FORM: Live validation feedback (clear error on input)
// ========================
document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
  field.addEventListener('input', () => {
    if (field.value.trim()) {
      field.style.borderColor = '';
      field.removeAttribute('aria-invalid');
    }
  });
});

// ========================
// PORTFOLIO FILTER (portfolio.html only)
// ========================
const portfolioGrid = document.getElementById('portfolioGrid');
if (portfolioGrid) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      portfolioGrid.querySelectorAll('.portfolio-card').forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });
}

// ========================
// DEBUG / Console branding
// ========================
console.log('%c⚡ Zenvora Technologies', 'color:#3b82f6;font-size:18px;font-weight:bold;');
console.log('%c✅ Website loaded successfully', 'color:#22c55e;font-size:13px;');
