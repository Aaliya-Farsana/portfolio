/* ==========================================================================
   ALIYA FARSANA SALIM — PORTFOLIO JAVASCRIPT
   Pure Vanilla JS: Theme Toggle, Mobile Menu, Scroll Animations & Form Validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- 1. Dark / Light Mode Toggle ---------- */
  const themeToggle = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';

  htmlEl.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    htmlEl.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });

  /* ---------- 2. Responsive Hamburger Menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu when a navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 3. Active Nav Link on Scroll ---------- */
  const sections = document.querySelectorAll('main section[id]');

  const updateActiveNav = () => {
    const scrollY = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  /* ---------- 4. Back-to-Top Button ---------- */
  const backToTopBtn = document.getElementById('back-to-top');

  const toggleBackToTop = () => {
    backToTopBtn.classList.toggle('visible', window.scrollY > 400);
  };

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', () => {
    updateActiveNav();
    toggleBackToTop();
  });

  /* ---------- 5. Scroll Reveal & Skill Bar Animations ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('active');

        // Animate skill progress bar if this element contains one
        const progressBar = entry.target.querySelector('.skill-progress');
        if (progressBar) {
          const targetWidth = progressBar.getAttribute('data-progress');
          progressBar.style.width = `${targetWidth}%`;
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ---------- 6. Contact Form Frontend Validation ---------- */
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  const formStatus = document.getElementById('form-status');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    formStatus.textContent = '';

    let isValid = true;

    if (nameInput.value.trim().length < 2) {
      nameError.textContent = 'Please enter your name (at least 2 characters).';
      isValid = false;
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    if (messageInput.value.trim().length < 10) {
      messageError.textContent = 'Please enter a message (at least 10 characters).';
      isValid = false;
    }

    if (isValid) {
      formStatus.textContent =
        'Thank you! Your message passed frontend validation (demo only — no data was sent).';
      contactForm.reset();
    }
  });

  /* ---------- 7. Dynamic Footer Year ---------- */
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ---------- 8. Floating Glitter & Sparkles in Hero ---------- */
  const sparklesContainer = document.getElementById('hero-sparkles');
  if (sparklesContainer) {
    const sparkleSymbols = ['✦', '✧', '✨', '•'];
    const sparkleCount = 22;

    for (let i = 0; i < sparkleCount; i++) {
      const sparkle = document.createElement('span');
      sparkle.className = 'sparkle';
      sparkle.textContent = sparkleSymbols[i % sparkleSymbols.length];

      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${Math.random() * 100}%`;
      sparkle.style.fontSize = `${0.65 + Math.random() * 0.9}rem`;
      sparkle.style.setProperty('--duration', `${3.5 + Math.random() * 4}s`);
      sparkle.style.setProperty('--delay', `${Math.random() * 4}s`);

      sparklesContainer.appendChild(sparkle);
    }
  }
});

