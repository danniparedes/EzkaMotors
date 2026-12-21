/**
 * @file scripts/carousels.js
 * @description Accessible carousel controllers for the "¿Cómo es tu ruta?"
 * full-bleed showcase and the 3-card FAQ carousel.
 * Exports `window.EzkaApp.carousels`.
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
   * Creates a single FAQ article card node using safe DOM APIs.
   *
   * @param {object} item - FAQ item definition from `EzkaApp.data.FAQ_PAGES`.
   * @returns {HTMLElement} Constructed `.faq-card` element.
   */
  function buildFaqCard(item) {
    const article = document.createElement('article');
    article.className = 'faq-card';

    const media = document.createElement('div');
    media.className = 'faq-card__media';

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
    heading.textContent = item.question;

    const answer = document.createElement('p');
    answer.className = 'faq-card__answer';
    answer.textContent = item.shortAnswer;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn--dark btn--compact faq-card__cta';
    btn.setAttribute('data-open-modal', 'faq');
    btn.setAttribute('data-faq-id', item.id);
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
      items.forEach((item) => {
        fragment.appendChild(buildFaqCard(item));
      });

      grid.replaceChildren(fragment);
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
    initRouteCarousel,
    initFaqCarousel,
  };
})(window);
