/* ═══════════════════════════════════════════════════════
   ALYSSA FITNESS — script.js (multi-page)
   Menu burger | Scroll animations | Slider témoignages
   Header sticky | Active nav (URL-based) | Form contact
═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── UTILITAIRES ─────────────────────────────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];


  /* ─── HEADER STICKY ──────────────────────────────── */
  const header = $('#header');

  if (header) {
    function updateHeader() {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }


  /* ─── MENU BURGER ────────────────────────────────── */
  const burger     = $('#burger');
  const mobileMenu = $('#mobile-menu');

  if (burger && mobileMenu) {
    const mobileLinks = $$('.mobile-nav-link, .mobile-cta');

    function openMenu() {
      burger.classList.add('open');
      mobileMenu.classList.add('open');
      burger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    burger.addEventListener('click', () => {
      burger.classList.contains('open') ? closeMenu() : openMenu();
    });

    mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

    document.addEventListener('click', (e) => {
      if (header && !header.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }


  /* ─── NAVIGATION ACTIVE (URL-based, multi-page) ──── */
  const navLinks = $$('.nav-link');

  if (navLinks.length > 0) {
    const path        = window.location.pathname;
    const currentFile = path.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
      const href = link.getAttribute('href') || '';

      const isActive =
        href === currentFile ||
        (currentFile === '' && href === 'index.html') ||
        (currentFile === 'index.html' && href === 'index.html');

      link.classList.toggle('active', isActive);
    });
  }


  /* ─── ANIMATIONS AU SCROLL (IntersectionObserver) ── */
  const revealElements = $$('.reveal');

  if (revealElements.length > 0) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
      );
      revealElements.forEach(el => revealObserver.observe(el));
    } else {
      revealElements.forEach(el => el.classList.add('visible'));
    }
  }


  /* ─── SLIDER TÉMOIGNAGES (mobile uniquement) ─────── */
  const track          = $('#testimonialsTrack');
  const dotsContainer  = $('#testimonialsDots');

  if (track && dotsContainer) {
    const dots     = $$('.dot', dotsContainer);
    let current    = 0;
    let isSlider   = false;
    let startX     = 0;
    let isDragging = false;

    function goToSlide(index) {
      if (!isSlider) return;
      const cardCount = track.children.length;
      index   = Math.max(0, Math.min(index, cardCount - 1));
      current = index;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('dot--active', i === current));
    }

    function initSlider() {
      const isMobile = window.innerWidth <= 768;
      if (isMobile && !isSlider) {
        isSlider = true;
        track.style.transform = `translateX(-${current * 100}%)`;
      } else if (!isMobile && isSlider) {
        isSlider = false;
        track.style.transform = '';
        current  = 0;
      }
    }

    dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));

    track.addEventListener('touchstart', (e) => {
      startX     = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      if (!isDragging || !isSlider) return;
      isDragging = false;
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) diff > 0 ? goToSlide(current + 1) : goToSlide(current - 1);
    });

    track.addEventListener('mousedown', (e) => {
      startX     = e.clientX;
      isDragging = true;
      track.style.cursor = 'grabbing';
    });

    track.addEventListener('mouseup', (e) => {
      if (!isDragging || !isSlider) return;
      isDragging = false;
      track.style.cursor = '';
      const diff = startX - e.clientX;
      if (Math.abs(diff) > 50) diff > 0 ? goToSlide(current + 1) : goToSlide(current - 1);
    });

    track.addEventListener('mouseleave', () => {
      isDragging = false;
      track.style.cursor = '';
    });

    initSlider();
    window.addEventListener('resize', initSlider, { passive: true });
  }


  /* ─── BOUTON VIDÉO HERO ──────────────────────────── */
  const videoBtn = $('.hero__video-btn');
  if (videoBtn) {
    videoBtn.addEventListener('click', () => {
      alert("La vidéo de présentation sera disponible prochainement.");
    });
  }


  /* ─── SCROLL DOUX POUR LES ANCRES PRÉSENTES ─────── */
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return; // ancre absente sur cette page — on ne fait rien

      e.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ─── FORMULAIRE CONTACT ─────────────────────────── */
  const contactForm = $('#contactForm');
  const formSuccess = $('#formSuccess');

  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.style.display = 'none';
      formSuccess.classList.add('visible');
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

})();
