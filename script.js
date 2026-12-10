/* ============================================================
   GANAPATHI KAKARLA — PORTFOLIO — script.js
   Navigation, Project Filters, Power BI Carousel, Scroll FX
   ============================================================ */

(function () {
  'use strict';

  // ─── PAGE NAVIGATION ────────────────────────────────────────
  const pages    = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('.nav-link');

  function showPage(pageId) {
    pages.forEach(p => {
      if (p.id === 'page-' + pageId) {
        p.classList.remove('hidden');
        // retrigger animation
        p.style.animation = 'none';
        p.offsetHeight;
        p.style.animation = '';
      } else {
        p.classList.add('hidden');
      }
    });

    navLinks.forEach(l => {
      l.classList.toggle('active', l.dataset.page === pageId);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu
    const navLinksEl = document.getElementById('nav-links');
    navLinksEl.classList.remove('open');
  }

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      showPage(link.dataset.page);
    });
  });

  // Default page
  showPage('about');

  // ─── MOBILE HAMBURGER ─────────────────────────────────────
  const hamburger = document.getElementById('nav-hamburger');
  const navLinksEl = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
  });

  // ─── HEADER SCROLL SHADOW ─────────────────────────────────
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // ─── PROJECT FILTERS ─────────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // ─── POWER BI CAROUSEL ───────────────────────────────────
  const slides = document.querySelectorAll('.pbi-slide');
  const dots   = document.querySelectorAll('.pbi-dot');
  let currentSlide = 0;
  let carouselInterval = null;

  function goToSlide(idx) {
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    dots.forEach((d, i)  => d.classList.toggle('active', i === idx));
    currentSlide = idx;
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.idx));
      resetCarousel();
    });
  });

  function advanceCarousel() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startCarousel() {
    carouselInterval = setInterval(advanceCarousel, 3000);
  }

  function resetCarousel() {
    clearInterval(carouselInterval);
    startCarousel();
  }

  if (slides.length > 0) {
    startCarousel();
  }

  // ─── INTERSECTION OBSERVER — FADE IN ELEMENTS ─────────────
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all animate-able items
  const animItems = document.querySelectorAll(
    '.project-card, .intern-card, .research-card, .cert-highlight-card, .achievement-card, .edu-item, .pro-cert-card, .deliverable-item'
  );
  animItems.forEach(el => {
    el.classList.add('anim-item');
    observer.observe(el);
  });

  // ─── RESUME EMAIL COPY ───────────────────────────────────
  const copyEmailBtn = document.getElementById('copy-resume-email-btn');
  const copyFeedback = document.getElementById('copy-resume-feedback');
  if (copyEmailBtn && copyFeedback) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'kakarlagana18@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Email Copied ✓';
        copyFeedback.textContent = 'Copied ' + email + ' to your clipboard.';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy ' + email;
          copyFeedback.textContent = 'Direct response typically within 24 hours.';
        }, 2600);
      } catch (err) {
        window.location.href = 'mailto:' + email;
      }
    });
  }

})();
