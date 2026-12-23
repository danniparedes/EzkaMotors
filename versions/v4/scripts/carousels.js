/**
 * @file scripts/carousels.js
 * @description Accessible carousel controllers for the Hero featured-model
 * slider, the "¿Cómo es tu ruta?" full-bleed showcase, and the 3-card FAQ
 * carousel. Exports `window.EzkaApp.carousels`.
 */

(function registerEzkaCarousels(global) {
  'use strict';

  const EzkaApp = (global.EzkaApp = global.EzkaApp || {});

  /**
   * Enables Left/Right arrow keyboard navigation across a dot tablist.
   *
   * @param {HTMLElement[]} dots - Ordered list of pagination dot buttons.
   * @param {(index: number) => void} onSelect - Callback invoked with the target index.
   * @returns {void}
   */
  function bindTablistKeyboard(dots, onSelect) {
    dots.forEach((dot, idx) => {
      dot.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
          return;
        }
        event.preventDefault();
        const delta = event.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (idx + delta + dots.length) % dots.length;
        onSelect(nextIdx);
        dots[nextIdx].focus();
      });
    });
  }

  /**
   * Initializes the main Hero featured-model slider (Scene 1: Skyworth EV6 II,
   * Scene 2: BAW 212). Supports previous/next controls, pagination dots,
   * keyboard arrow navigation, touch swipe gestures, and accessible autoplay
   * that pauses on hover, focus, modal open, hidden tab, or reduced motion.
   *
   * @returns {void}
   */
  function initHeroCarousel() {
    const root = document.querySelector('[data-hero-carousel]');
    if (!root) {
      return;
    }

    const slides = Array.from(root.querySelectorAll('[data-hero-slide]'));
    const dots = Array.from(root.querySelectorAll('[data-hero-dot]'));
    const prevBtn = root.querySelector('[data-hero-prev]');
    const nextBtn = root.querySelector('[data-hero-next]');
    const track = root.querySelector('[data-hero-track]');
    const statusEl = root.querySelector('[data-hero-status]');

    if (slides.length < 2) {
      return;
    }

    const AUTOPLAY_INTERVAL_MS = 7000;
    const SWIPE_THRESHOLD_PX = 45;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentIndex = 0;
    let isPaused = false;
    let autoplayTimer = null;
    let touchStartX = null;
    let touchStartY = null;

    /**
     * Activates a hero slide by index and synchronizes ARIA/inert states so
     * keyboard focus never reaches controls inside inactive slides.
     *
     * @param {number} targetIndex - Zero-based slide index.
     * @param {{ announce?: boolean }} [options] - Optional behavior flags.
     * @returns {void}
     */
    function selectSlide(targetIndex, options) {
      const announce = Boolean(options && options.announce);
      const safeIndex = ((targetIndex % slides.length) + slides.length) % slides.length;
      currentIndex = safeIndex;

      slides.forEach((slide, idx) => {
        const isActive = idx === safeIndex;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
        slide.inert = !isActive;

        // Explicit tabindex fallback for browsers without full inert support
        const focusables = slide.querySelectorAll('a, button');
        focusables.forEach((el) => {
          if (isActive) {
            el.removeAttribute('tabindex');
          } else {
            el.setAttribute('tabindex', '-1');
          }
        });
      });

      dots.forEach((dot, idx) => {
        dot.setAttribute('aria-selected', String(idx === safeIndex));
      });

      if (announce && statusEl) {
        const label = slides[safeIndex].getAttribute('data-slide-label') || '';
        statusEl.textContent = label;
      }
    }

    /**
     * Restarts the automatic slide timer unless reduced motion is preferred.
     *
     * @returns {void}
     */
    function restartAutoplay() {
      if (autoplayTimer) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }

      if (prefersReducedMotion) {
        return;
      }

      autoplayTimer = window.setInterval(() => {
        if (
          isPaused ||
          document.hidden ||
          document.body.classList.contains('is-modal-open')
        ) {
          return;
        }
        selectSlide(currentIndex + 1, { announce: false });
      }, AUTOPLAY_INTERVAL_MS);
    }

    /**
     * Handles user-initiated slide transitions and resets autoplay cadence.
     *
     * @param {number} targetIndex - Target slide index.
     * @returns {void}
     */
    function goToSlide(targetIndex) {
      selectSlide(targetIndex, { announce: true });
      restartAutoplay();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-hero-dot'));
        goToSlide(Number.isNaN(idx) ? 0 : idx);
      });
    });

    if (dots.length) {
      bindTablistKeyboard(dots, goToSlide);
    }

    if (track) {
      track.addEventListener(
        'touchstart',
        (event) => {
          if (!event.touches || event.touches.length !== 1) return;
          touchStartX = event.touches[0].clientX;
          touchStartY = event.touches[0].clientY;
        },
        { passive: true }
      );

      track.addEventListener(
        'touchend',
        (event) => {
          if (touchStartX === null || touchStartY === null || !event.changedTouches) {
            return;
          }
          const deltaX = event.changedTouches[0].clientX - touchStartX;
          const deltaY = event.changedTouches[0].clientY - touchStartY;
          touchStartX = null;
          touchStartY = null;

          // Ignore vertical scroll gestures and minor taps
          if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX || Math.abs(deltaX) <= Math.abs(deltaY)) {
            return;
          }

          goToSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
        },
        { passive: true }
      );
    }

    root.addEventListener('mouseenter', () => {
      isPaused = true;
    });

    root.addEventListener('mouseleave', () => {
      isPaused = false;
    });

    root.addEventListener('focusin', () => {
      isPaused = true;
    });

    root.addEventListener('focusout', (event) => {
      if (!root.contains(event.relatedTarget)) {
        isPaused = false;
      }
    });

    selectSlide(0, { announce: false });
    restartAutoplay();
  }

  /**
   * Initializes the "¿Cómo es tu ruta?" route showcase carousel.
   * Updates slide visibility, active dot ARIA state, and the slanted gradient
   * callout copy/CTA target when switching slides.
   *
   * @returns {void}
   */
  function initRouteCarousel() {
    const root = document.querySelector('[data-route-carousel]');
    if (!root || !EzkaApp.data) {
      return;
    }

    const slides = Array.from(root.querySelectorAll('[data-route-slide]'));
    const dots = Array.from(root.querySelectorAll('[data-route-dot]'));
    const titleEl = root.querySelector('[data-route-title]');
    const subtitleEl = root.querySelector('[data-route-subtitle]');
    const ctaEl = root.querySelector('[data-route-cta]');
    const routeData = EzkaApp.data.ROUTE_SLIDES;

    if (!slides.length || !dots.length) {
      return;
    }

    /**
     * Activates a specific route slide by index.
     *
     * @param {number} targetIndex - Zero-based slide index.
     * @returns {void}
     */
    function selectSlide(targetIndex) {
      const safeIndex = ((targetIndex % slides.length) + slides.length) % slides.length;
      const meta = routeData[safeIndex];

      slides.forEach((slide, idx) => {
        const isActive = idx === safeIndex;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
      });

      dots.forEach((dot, idx) => {
        dot.setAttribute('aria-selected', String(idx === safeIndex));
      });

      if (meta) {
        if (titleEl) titleEl.textContent = meta.title;
        if (subtitleEl) subtitleEl.textContent = meta.subtitle;
        if (ctaEl) ctaEl.setAttribute('data-model-id', meta.modelId);
      }
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-route-dot'));
        selectSlide(Number.isNaN(idx) ? 0 : idx);
      });
    });

    bindTablistKeyboard(dots, selectSlide);
  }

  /**
   * Creates a single FAQ article card node using safe DOM APIs, applying
   * side-aware entrance animation attributes matching the card's column position.
   *
   * @param {object} item - FAQ item definition from `EzkaApp.data.FAQ_PAGES`.
   * @param {number} columnIndex - Zero-based column position (0: left, 1: center, 2: right).
   * @returns {HTMLElement} Constructed `.faq-card` element.
   */
  function buildFaqCard(item, columnIndex) {
    const mediaReveal =
      columnIndex === 0
        ? 'from-left'
        : columnIndex === 2
          ? 'from-right'
          : 'fade-up';
    const staggerStep = String(columnIndex + 1);

    const article = document.createElement('article');
    article.className = 'faq-card';

    const media = document.createElement('div');
    media.className = 'faq-card__media';
    media.setAttribute('data-reveal', mediaReveal);

    const img = document.createElement('img');
    img.className = 'faq-card__image';
    img.src = item.image;
    img.alt = item.alt;
    img.width = item.width;
    img.height = item.height;
    img.loading = 'lazy';
    media.appendChild(img);

    const body = document.createElement('div');
    body.className = 'faq-card__body';

    const heading = document.createElement('h2');
    heading.className = 'faq-card__question';
    heading.setAttribute('data-reveal', 'zoom-in');
    heading.setAttribute('data-reveal-delay', staggerStep);
    heading.textContent = item.question;

    const answer = document.createElement('p');
    answer.className = 'faq-card__answer';
    answer.setAttribute('data-reveal', 'fade-up');
    answer.setAttribute('data-reveal-delay', staggerStep);
    answer.textContent = item.shortAnswer;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn--dark btn--compact faq-card__cta';
    btn.setAttribute('data-open-modal', 'faq');
    btn.setAttribute('data-faq-id', item.id);
    btn.setAttribute('data-reveal', 'fade-up');
    btn.setAttribute('data-reveal-delay', String(Math.min(columnIndex + 2, 4)));
    btn.textContent = 'Ver más';

    body.append(heading, answer, btn);
    article.append(media, body);
    return article;
  }

  /**
   * Initializes the 3-card FAQ carousel controlled by pagination dots.
   *
   * @returns {void}
   */
  function initFaqCarousel() {
    const root = document.querySelector('[data-faq-carousel]');
    if (!root || !EzkaApp.data) {
      return;
    }

    const grid = root.querySelector('[data-faq-grid]');
    const dots = Array.from(root.querySelectorAll('[data-faq-dot]'));
    const pages = EzkaApp.data.FAQ_PAGES;

    if (!grid || !dots.length || !pages.length) {
      return;
    }

    /**
     * Renders the FAQ cards for the requested page index.
     *
     * @param {number} pageIndex - Zero-based FAQ page index.
     * @returns {void}
     */
    function selectPage(pageIndex) {
      const safeIndex = ((pageIndex % pages.length) + pages.length) % pages.length;
      const items = pages[safeIndex];

      dots.forEach((dot, idx) => {
        dot.setAttribute('aria-selected', String(idx === safeIndex));
      });

      const fragment = document.createDocumentFragment();
      items.forEach((item, idx) => {
        fragment.appendChild(buildFaqCard(item, idx));
      });

      grid.replaceChildren(fragment);

      if (EzkaApp.animations) {
        EzkaApp.animations.animateContainer(grid);
      }
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-faq-dot'));
        selectPage(Number.isNaN(idx) ? 0 : idx);
      });
    });

    bindTablistKeyboard(dots, selectPage);
  }

  EzkaApp.carousels = {
    initHeroCarousel,
    initRouteCarousel,
    initFaqCarousel,
  };
})(window);
