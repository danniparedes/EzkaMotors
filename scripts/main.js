/**
 * @file scripts/main.js
 * @description Application bootstrap for the Ezka Motors landing page.
 * Wires sticky header elevation, accessible mobile navigation drawer,
 * carousel controllers, and delegated modal triggers.
 */

(function initEzkaApplication(global) {
  'use strict';

  const EzkaApp = (global.EzkaApp = global.EzkaApp || {});

  /**
   * Toggles subtle elevation shadow on the sticky header once the user scrolls.
   *
   * @returns {void}
   */
  function initHeaderScrollState() {
    const header = document.querySelector('[data-header]');
    if (!header) return;

    const syncState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };

    syncState();
    window.addEventListener('scroll', syncState, { passive: true });
  }

  /**
   * Initializes the accessible mobile navigation drawer (open, close, Escape,
   * backdrop dismissal, and focus restoration).
   *
   * @returns {void}
   */
  function initMobileDrawer() {
    const drawer = document.querySelector('[data-drawer]');
    const openBtn = document.querySelector('[data-drawer-open]');
    const closeBtns = document.querySelectorAll('[data-drawer-close]');
    const links = document.querySelectorAll('[data-drawer-link]');

    if (!drawer || !openBtn) return;

    /**
     * Updates mobile drawer open state and ARIA attributes.
     *
     * @param {boolean} isOpen - Desired visibility state.
     * @returns {void}
     */
    function setOpen(isOpen) {
      drawer.classList.toggle('is-open', isOpen);
      drawer.setAttribute('aria-hidden', String(!isOpen));
      openBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('is-modal-open', isOpen);

      if (isOpen) {
        const firstClose = drawer.querySelector('[data-drawer-close]');
        if (firstClose) firstClose.focus();
      } else {
        openBtn.focus();
      }
    }

    openBtn.addEventListener('click', () => setOpen(true));

    closeBtns.forEach((btn) => {
      btn.addEventListener('click', () => setOpen(false));
    });

    links.forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    drawer.addEventListener('click', (event) => {
      if (event.target === drawer) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /**
   * Binds delegated click handlers for every `[data-open-modal]` trigger on
   * the page, including dynamically rendered FAQ carousel cards.
   *
   * @param {{ open: (type: string, trigger?: HTMLElement) => void } | null} modalController
   * @returns {void}
   */
  function initModalTriggers(modalController) {
    if (!modalController) return;

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-modal]');
      if (!trigger) return;

      const modalType = trigger.getAttribute('data-open-modal');
      if (modalType) {
        modalController.open(modalType, trigger);
      }
    });
  }

  /**
   * Bootstraps all UI modules once the DOM is parsed.
   *
   * @returns {void}
   */
  function bootstrap() {
    initHeaderScrollState();
    initMobileDrawer();

    if (EzkaApp.carousels) {
      EzkaApp.carousels.initHeroCarousel();
      EzkaApp.carousels.initRouteCarousel();
      EzkaApp.carousels.initFaqCarousel();
    }

    const hasPageLoader = Boolean(
      EzkaApp.loader && document.querySelector('[data-page-loader]')
    );

    if (EzkaApp.animations) {
      EzkaApp.animations.initScrollReveals({ deferHero: hasPageLoader });
    }

    if (hasPageLoader) {
      EzkaApp.loader.initPageLoader({
        onDismiss: () => {
          if (EzkaApp.animations) {
            EzkaApp.animations.triggerHeroEntrance();
          }
        },
      });
    }

    const modalController = EzkaApp.modals
      ? EzkaApp.modals.createModalController()
      : null;
    initModalTriggers(modalController);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);
