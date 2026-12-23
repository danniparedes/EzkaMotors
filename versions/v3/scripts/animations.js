/**
 * @file scripts/animations.js
 * @description Scroll-triggered and dynamic-container entrance animation
 * controller for the Ezka Motors landing page. Uses `IntersectionObserver`
 * with progressive enhancement and full `prefers-reduced-motion` support.
 * Exports `window.EzkaApp.animations`.
 */

(function registerEzkaAnimations(global) {
  'use strict';

  const EzkaApp = (global.EzkaApp = global.EzkaApp || {});

  const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
  const REVEAL_CLASS = 'is-revealed';
  const ROOT_ENABLED_CLASS = 'has-reveal-animations';
  const HERO_ENTERED_CLASS = 'is-hero-entered';

  const supportsObserver = typeof global.IntersectionObserver === 'function';
  const prefersReducedMotion =
    typeof global.matchMedia === 'function' &&
    global.matchMedia(REDUCED_MOTION_QUERY).matches;

  const animationsEnabled = supportsObserver && !prefersReducedMotion;

  // Enable initial pre-reveal styles synchronously at script parse time to
  // avoid a flash of static content while keeping CSS-only fallback safe.
  if (animationsEnabled && document.documentElement) {
    document.documentElement.classList.add(ROOT_ENABLED_CLASS);
  }

  /** @type {IntersectionObserver | null} */
  let sharedObserver = null;

  /**
   * Lazily creates the shared IntersectionObserver used to trigger one-time
   * entrance transitions as elements scroll into the viewport.
   *
   * @returns {IntersectionObserver | null}
   */
  function getObserver() {
    if (!animationsEnabled) {
      return null;
    }

    if (!sharedObserver) {
      sharedObserver = new global.IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            // Reveal elements entering the viewport as well as elements already
            // scrolled past (e.g. direct anchor jumps to lower sections).
            if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
              entry.target.classList.add(REVEAL_CLASS);
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -48px 0px',
        }
      );
    }

    return sharedObserver;
  }

  /**
   * Triggers the above-the-fold hero entrance choreography on the next paint
   * frame so Scene 1 animates smoothly immediately after page load.
   *
   * @returns {void}
   */
  function triggerHeroEntrance() {
    const hero = document.querySelector('[data-hero-carousel]');
    if (!hero) {
      return;
    }

    if (!animationsEnabled) {
      hero.classList.add(HERO_ENTERED_CLASS);
      return;
    }

    // Double rAF guarantees the browser paints the initial offset pose before
    // transitioning to the entered state.
    global.requestAnimationFrame(() => {
      global.requestAnimationFrame(() => {
        hero.classList.add(HERO_ENTERED_CLASS);
      });
    });
  }

  /**
   * Initializes scroll-reveal observers across all `[data-reveal]` elements
   * currently in the document and optionally kicks off the hero entrance.
   *
   * @param {{ deferHero?: boolean }} [options] - Set `deferHero: true` when an
   *   initial page loader will invoke `triggerHeroEntrance()` on dismiss.
   * @returns {void}
   */
  function initScrollReveals(options) {
    const config = options || {};
    if (!config.deferHero) {
      triggerHeroEntrance();
    }

    const targets = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!targets.length) {
      return;
    }

    if (!animationsEnabled) {
      targets.forEach((el) => el.classList.add(REVEAL_CLASS));
      return;
    }

    const observer = getObserver();
    if (!observer) {
      return;
    }

    targets.forEach((el) => {
      if (!el.classList.contains(REVEAL_CLASS)) {
        observer.observe(el);
      }
    });
  }

  /**
   * Animates newly inserted `[data-reveal]` elements inside a visible container
   * (such as paginated FAQ cards swapped in by the carousel controller).
   *
   * @param {HTMLElement | null} container - Parent element holding new nodes.
   * @returns {void}
   */
  function animateContainer(container) {
    if (!container) {
      return;
    }

    const targets = Array.from(container.querySelectorAll('[data-reveal]'));
    if (!targets.length) {
      return;
    }

    if (!animationsEnabled) {
      targets.forEach((el) => el.classList.add(REVEAL_CLASS));
      return;
    }

    global.requestAnimationFrame(() => {
      global.requestAnimationFrame(() => {
        targets.forEach((el) => el.classList.add(REVEAL_CLASS));
      });
    });
  }

  EzkaApp.animations = {
    initScrollReveals,
    triggerHeroEntrance,
    animateContainer,
  };
})(window);
