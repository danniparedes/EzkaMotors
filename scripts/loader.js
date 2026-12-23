/**
 * @file scripts/loader.js
 * @description Initial page preloader controller for the Ezka Motors landing
 * page. Keeps the branded logo-and-spinner overlay visible until fonts and
 * above-the-fold assets settle (bounded by a hard failsafe timeout), then
 * fades it out smoothly and notifies callers so hero entrance animations
 * begin right as the page is revealed.
 * Exports `window.EzkaApp.loader`.
 */

(function registerEzkaLoader(global) {
  'use strict';

  const EzkaApp = (global.EzkaApp = global.EzkaApp || {});

  const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
  const LOADING_BODY_CLASS = 'is-loading';
  const HIDING_CLASS = 'is-hiding';

  /* Minimum display duration prevents a jarring micro-flash on fast local loads,
     while MAX_WAIT_MS guarantees slow external connections never trap the user. */
  const MIN_DISPLAY_MS = 750;
  const MAX_WAIT_MS = 2800;
  const EXIT_FALLBACK_MS = 650;
  const HERO_HANDOFF_DELAY_MS = 120;

  const prefersReducedMotion =
    typeof global.matchMedia === 'function' &&
    global.matchMedia(REDUCED_MOTION_QUERY).matches;

  /**
   * Resolves once the window load event has fired (or immediately if already
   * complete), paired with `document.fonts.ready` when available.
   *
   * @returns {Promise<void>}
   */
  function waitForDocumentReady() {
    const windowLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => {
            global.addEventListener('load', resolve, { once: true });
          });

    const fontsReady =
      document.fonts && typeof document.fonts.ready === 'object'
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    return Promise.all([windowLoaded, fontsReady]).then(() => {});
  }

  /**
   * Initializes the full-viewport brand preloader and coordinates its smooth
   * exit with optional post-load callbacks (such as the hero entrance).
   *
   * @param {{ onDismiss?: () => void }} [options] - Lifecycle hooks.
   * @returns {{ dismiss: () => void } | null} Controller handle, or null if no
   *   loader element exists in the document.
   */
  function initPageLoader(options) {
    const config = options || {};
    const onDismiss =
      typeof config.onDismiss === 'function' ? config.onDismiss : null;

    const loader = document.querySelector('[data-page-loader]');
    if (!loader || loader.hidden) {
      if (onDismiss) {
        onDismiss();
      }
      return null;
    }

    const startTime =
      typeof global.performance !== 'undefined' &&
      typeof global.performance.now === 'function'
        ? global.performance.now()
        : Date.now();

    let isDismissed = false;
    let isRemoved = false;
    let failsafeTimerId = null;

    document.body.classList.add(LOADING_BODY_CLASS);

    /**
     * Marks the loader hidden after its fade-out completes so CSS animations
     * stop consuming compositor resources.
     *
     * @returns {void}
     */
    function finalizeRemoval() {
      if (isRemoved) {
        return;
      }
      isRemoved = true;
      loader.hidden = true;
    }

    /**
     * Begins the loader fade-out, unlocks page scrolling, and hands off to the
     * hero entrance choreography. Safe to call more than once.
     *
     * @returns {void}
     */
    function dismiss() {
      if (isDismissed) {
        return;
      }
      isDismissed = true;

      if (failsafeTimerId !== null) {
        global.clearTimeout(failsafeTimerId);
        failsafeTimerId = null;
      }

      document.body.classList.remove(LOADING_BODY_CLASS);
      loader.setAttribute('aria-hidden', 'true');

      if (prefersReducedMotion) {
        finalizeRemoval();
        if (onDismiss) {
          onDismiss();
        }
        return;
      }

      loader.classList.add(HIDING_CLASS);

      // Start the hero entrance slightly into the fade-out so the reveal feels
      // continuous rather than waiting for a completely static frame.
      if (onDismiss) {
        global.setTimeout(onDismiss, HERO_HANDOFF_DELAY_MS);
      }

      const handleTransitionEnd = (event) => {
        if (event.target === loader && event.propertyName === 'opacity') {
          loader.removeEventListener('transitionend', handleTransitionEnd);
          finalizeRemoval();
        }
      };

      loader.addEventListener('transitionend', handleTransitionEnd);
      global.setTimeout(finalizeRemoval, EXIT_FALLBACK_MS);
    }

    // Hard upper bound so an unreachable external resource never stalls display.
    failsafeTimerId = global.setTimeout(dismiss, MAX_WAIT_MS);

    waitForDocumentReady().then(() => {
      if (isDismissed) {
        return;
      }

      const now =
        typeof global.performance !== 'undefined' &&
        typeof global.performance.now === 'function'
          ? global.performance.now()
          : Date.now();
      const elapsed = now - startTime;
      const minDisplay = prefersReducedMotion ? 0 : MIN_DISPLAY_MS;
      const remaining = Math.max(0, minDisplay - elapsed);

      if (remaining > 0) {
        global.setTimeout(dismiss, remaining);
      } else {
        dismiss();
      }
    });

    return { dismiss };
  }

  EzkaApp.loader = {
    initPageLoader,
  };
})(window);
