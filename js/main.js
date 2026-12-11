/* ==========================================================================
   Criado Barber Studio — Interacciones de interfaz
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Estado del header al hacer scroll
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     2. Menú drawer móvil accesible
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerLinks = mobileDrawer ? mobileDrawer.querySelectorAll('a') : [];

  const openDrawer = () => {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    if (menuClose) menuClose.focus();
  };

  const closeDrawer = ({ restoreFocus = true } = {}) => {
    if (!mobileDrawer || !menuToggle) return;
    if (!mobileDrawer.classList.contains('is-open')) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    if (restoreFocus) menuToggle.focus();
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer && mobileDrawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (menuClose) {
    menuClose.addEventListener('click', () => closeDrawer());
  }

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => closeDrawer({ restoreFocus: false }));
  });

  // Cerrar el drawer si se amplía la pantalla a escritorio
  const desktopMedia = window.matchMedia('(min-width: 900px)');
  desktopMedia.addEventListener('change', (event) => {
    if (event.matches) {
      closeDrawer({ restoreFocus: false });
    }
  });

  /* ------------------------------------------------------------------------
     3. Visor ampliado de galería (Lightbox accesible con navegación)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxTriggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  let activeLightboxIndex = 0;
  let lastFocusedElement = null;

  const renderLightboxItem = (index) => {
    if (!lightboxImg || !lightboxCaption || lightboxTriggers.length === 0) return;
    const total = lightboxTriggers.length;
    activeLightboxIndex = ((index % total) + total) % total;
    const trigger = lightboxTriggers[activeLightboxIndex];

    const src = trigger.getAttribute('data-lightbox-src');
    const alt = trigger.getAttribute('data-lightbox-alt') || '';
    const caption = trigger.getAttribute('data-lightbox-caption') || '';

    if (!src) return;

    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;

    if (lightboxCounter) {
      const currentNum = String(activeLightboxIndex + 1).padStart(2, '0');
      const totalNum = String(total).padStart(2, '0');
      lightboxCounter.textContent = `${currentNum} / ${totalNum}`;
    }
  };

  const openLightbox = (index, trigger) => {
    if (!lightbox) return;
    lastFocusedElement = trigger;
    renderLightboxItem(index);

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  lightboxTriggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => openLightbox(index, trigger));
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => renderLightboxItem(activeLightboxIndex - 1));
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => renderLightboxItem(activeLightboxIndex + 1));
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Atajos de teclado (Escape y flechas en el visor de galería)
  document.addEventListener('keydown', (event) => {
    if (lightbox && lightbox.classList.contains('is-open')) {
      if (event.key === 'Escape') {
        closeLightbox();
        return;
      }
      if (event.key === 'ArrowLeft') {
        renderLightboxItem(activeLightboxIndex - 1);
        return;
      }
      if (event.key === 'ArrowRight') {
        renderLightboxItem(activeLightboxIndex + 1);
        return;
      }
    }

    if (event.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     4. Animaciones suaves al hacer scroll (respetando movimiento reducido)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = document.querySelectorAll('[data-reveal]');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealElements.length > 0) {
    document.documentElement.classList.add('js-ready');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }
})();
