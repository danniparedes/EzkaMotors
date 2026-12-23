/**
 * @file scripts/modals.js
 * @description Accessible modal dialog controller for Ezka Motors prototype
 * interactions: test-drive booking, WhatsApp quote composer, financing
 * simulator, vehicle specs, pillar details, EV guide, FAQ details, and
 * social channel previews.
 * Exports `window.EzkaApp.modals`.
 */

(function registerEzkaModals(global) {
  'use strict';

  const EzkaApp = (global.EzkaApp = global.EzkaApp || {});

  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  /**
   * Escapes user-provided strings before inserting into HTML templates.
   *
   * @param {string} value - Raw string value.
   * @returns {string} HTML-safe escaped text.
   */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Formats a numeric USD amount cleanly for Ecuadorian Spanish locale.
   *
   * @param {number} amount - Dollar amount.
   * @returns {string} Formatted currency string (e.g., "$26.990").
   */
  function formatUsd(amount) {
    return (
      '$' +
      Math.round(amount)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, '.')
    );
  }

  /**
   * Returns tomorrow's date formatted as YYYY-MM-DD for default appointment input.
   *
   * @returns {string} ISO date string.
   */
  function getTomorrowIsoDate() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().split('T')[0];
  }

  /**
   * Builds a prefilled WhatsApp link targeting the official Ezka Motors number.
   *
   * @param {string} message - Message body to prefill in WhatsApp.
   * @returns {string} Encoded `wa.me` URL.
   */
  function buildWhatsAppHref(message) {
    const base = EzkaApp.data.SHOWROOM.whatsappUrl;
    const text = String(message || '').trim();
    return text ? `${base}?text=${encodeURIComponent(text)}` : base;
  }

  /**
   * Builds a prefilled `mailto:` link targeting the official sales email.
   *
   * @param {string} subject - Email subject line.
   * @param {string} body - Email message body.
   * @returns {string} Encoded `mailto:` URI.
   */
  function buildMailtoHref(subject, body) {
    const email = EzkaApp.data.SHOWROOM.email;
    const params = [];
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);
    return params.length ? `mailto:${email}?${params.join('&')}` : `mailto:${email}`;
  }

  /**
   * Renders a compact, accessible contact summary block sourced directly from
   * `EzkaApp.data.SHOWROOM` so every modal stays in sync with official details.
   *
   * @returns {string} Sanitized HTML string for the modal contact card.
   */
  function renderContactCardHtml() {
    const showroom = EzkaApp.data.SHOWROOM;
    return `
      <div class="modal-contact-card" aria-label="Contacto directo Ezka Motors">
        <p class="modal-contact-card__row">
          <strong>WhatsApp:</strong>
          <a
            class="modal-contact-card__link"
            href="${escapeHtml(showroom.whatsappUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >${escapeHtml(showroom.phone)}</a>
        </p>
        <p class="modal-contact-card__row">
          <strong>Correo:</strong>
          <a
            class="modal-contact-card__link"
            href="mailto:${escapeHtml(showroom.email)}"
          >${escapeHtml(showroom.email)}</a>
        </p>
        <p class="modal-contact-card__row">
          <strong>Dirección:</strong> ${escapeHtml(showroom.address)}
        </p>
      </div>
    `;
  }

  /**
   * Builds the modal controller attached to the `#ezka-modal` shell.
   * Handles focus trapping, Escape dismissal, backdrop click dismissal,
   * and focus restoration to the invoking trigger element.
   *
   * @returns {{ open: (type: string, trigger?: HTMLElement) => void, close: () => void } | null}
   */
  function createModalController() {
    const backdrop = document.querySelector('[data-modal-backdrop]');
    const dialog = document.querySelector('[data-modal-dialog]');
    const eyebrowEl = document.querySelector('[data-modal-eyebrow]');
    const titleEl = document.querySelector('[data-modal-title]');
    const bodyEl = document.querySelector('[data-modal-body]');
    const closeBtn = document.querySelector('[data-modal-close]');

    if (!backdrop || !dialog || !eyebrowEl || !titleEl || !bodyEl || !closeBtn) {
      return null;
    }

    let lastTrigger = null;

    /**
     * Closes the active modal and restores keyboard focus to the element that
     * opened it.
     *
     * @returns {void}
     */
    function close() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-modal-open');

      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    /**
     * Sets modal header text and replaces body content.
     *
     * @param {string} eyebrow - Small uppercase category label.
     * @param {string} title - Main dialog heading.
     * @param {string} bodyHtml - Sanitized HTML for modal body.
     * @returns {void}
     */
    function setContent(eyebrow, title, bodyHtml) {
      eyebrowEl.textContent = eyebrow;
      titleEl.textContent = title;
      bodyEl.innerHTML = bodyHtml;
    }

    /**
     * Renders the interactive test-drive appointment form and handles demo submit.
     *
     * @param {string} preselectedModel - Initial model option label.
     * @returns {void}
     */
    function renderTestDriveModal(preselectedModel) {
      const selected = preselectedModel || 'Skyworth EV6 II';
      const minDate = getTomorrowIsoDate();
      const showroom = EzkaApp.data.SHOWROOM;

      setContent(
        'Agenda tu prueba',
        'Reserva tu test drive en Quito',
        `
          <p>Elige tu modelo y el día que prefieres visitarnos en <strong>${escapeHtml(showroom.address)}</strong>. Recuerda traer tu licencia de conducir vigente.</p>
          <form class="demo-form" data-test-drive-form>
            <div class="form-field">
              <label for="td-model">Modelo de interés</label>
              <select id="td-model" name="model" required>
                <option value="Skyworth EV6 II" ${selected.includes('EV6') ? 'selected' : ''}>Skyworth EV6 II — Desde $26.990</option>
                <option value="BAW 212" ${selected.includes('BAW') ? 'selected' : ''}>BAW 212 4x4 — Desde $54.990</option>
              </select>
            </div>
            <div class="demo-form__row">
              <div class="form-field">
                <label for="td-date">Día preferido</label>
                <input id="td-date" name="date" type="date" min="${minDate}" value="${minDate}" required />
              </div>
              <div class="form-field">
                <label for="td-time">Horario</label>
                <select id="td-time" name="time" required>
                  <option value="09:30">09h30</option>
                  <option value="11:30">11h30</option>
                  <option value="14:30">14h30</option>
                  <option value="16:30">16h30</option>
                </select>
              </div>
            </div>
            <div class="demo-form__row">
              <div class="form-field">
                <label for="td-name">Nombre completo</label>
                <input id="td-name" name="name" type="text" placeholder="Ej. Camila Paredes" required />
              </div>
              <div class="form-field">
                <label for="td-phone">Teléfono / WhatsApp</label>
                <input id="td-phone" name="phone" type="tel" placeholder="Ej. 099 123 4567" required />
              </div>
            </div>
            <div class="modal-actions">
              <button type="submit" class="btn btn--dark">Confirmar solicitud</button>
            </div>
          </form>
          ${renderContactCardHtml()}
        `
      );

      const form = bodyEl.querySelector('[data-test-drive-form]');
      if (form) {
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          const fd = new FormData(form);
          const rawModel = String(fd.get('model') || '');
          const rawDate = String(fd.get('date') || '');
          const rawTime = String(fd.get('time') || '');
          const rawName = String(fd.get('name') || '');
          const rawPhone = String(fd.get('phone') || '');

          const model = escapeHtml(rawModel);
          const date = escapeHtml(rawDate);
          const time = escapeHtml(rawTime);
          const name = escapeHtml(rawName);
          const waSummary = `Hola Ezka Motors, soy ${rawName} (${rawPhone}). Quiero confirmar mi test drive del ${rawModel} el ${rawDate} a las ${rawTime}.`;
          const waHref = buildWhatsAppHref(waSummary);
          const mailHref = buildMailtoHref(
            `Solicitud de test drive — ${rawModel}`,
            waSummary
          );

          bodyEl.innerHTML = `
            <div class="demo-confirmation" role="status">
              <p class="demo-confirmation__title">Solicitud lista para confirmar</p>
              <p class="demo-confirmation__meta">
                <strong>Solicitante:</strong> ${name}<br />
                <strong>Modelo:</strong> ${model}<br />
                <strong>Fecha y hora:</strong> ${date} — ${time}<br />
                <strong>Showroom:</strong> ${escapeHtml(showroom.address)}<br />
                <strong>WhatsApp:</strong> <a class="modal-contact-card__link" href="${escapeHtml(showroom.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(showroom.phone)}</a><br />
                <strong>Correo:</strong> <a class="modal-contact-card__link" href="mailto:${escapeHtml(showroom.email)}">${escapeHtml(showroom.email)}</a>
              </p>
            </div>
            <div class="modal-actions">
              <a
                class="btn btn--gradient"
                href="${escapeHtml(waHref)}"
                target="_blank"
                rel="noopener noreferrer"
              >Enviar por WhatsApp</a>
              <a
                class="btn btn--outline"
                href="${escapeHtml(mailHref)}"
              >Enviar por correo</a>
              <button type="button" class="btn btn--dark" data-modal-inline-close>Entendido</button>
            </div>
          `;
        });
      }
    }

    /**
     * Renders the WhatsApp quote composer modal wired to the official
     * Ezka Motors WhatsApp number and sales email.
     *
     * @param {string} modelName - Selected vehicle or topic name.
     * @returns {void}
     */
    function renderWhatsAppModal(modelName) {
      const subject = modelName || 'Skyworth EV6 II';
      const showroom = EzkaApp.data.SHOWROOM;
      const defaultMsg = `Hola Ezka Motors, me gustaría recibir una cotización para ${subject} en Quito.`;
      const initialWaHref = buildWhatsAppHref(defaultMsg);
      const initialMailHref = buildMailtoHref(
        `Cotización ${subject} — Ezka Motors`,
        defaultMsg
      );

      setContent(
        'Asesoría por WhatsApp',
        'Cotiza por WhatsApp',
        `
          <p>Personaliza tu consulta para nuestro equipo comercial en Quito (<strong>${escapeHtml(showroom.phone)}</strong>).</p>
          <form class="demo-form" data-whatsapp-form>
            <div class="form-field">
              <label for="wa-message">Mensaje de cotización</label>
              <textarea id="wa-message" name="message" rows="3" required>${escapeHtml(defaultMsg)}</textarea>
            </div>
            <div class="modal-actions">
              <a
                class="btn btn--gradient"
                href="${escapeHtml(initialWaHref)}"
                target="_blank"
                rel="noopener noreferrer"
                data-whatsapp-send-link
              >Enviar por WhatsApp</a>
              <a
                class="btn btn--outline"
                href="${escapeHtml(initialMailHref)}"
                data-whatsapp-mail-link
              >Enviar por correo</a>
            </div>
          </form>
          ${renderContactCardHtml()}
        `
      );

      const form = bodyEl.querySelector('[data-whatsapp-form]');
      const textarea = bodyEl.querySelector('#wa-message');
      const waLink = bodyEl.querySelector('[data-whatsapp-send-link]');
      const mailLink = bodyEl.querySelector('[data-whatsapp-mail-link]');

      if (textarea && waLink && mailLink) {
        textarea.addEventListener('input', () => {
          const currentMsg = textarea.value.trim() || defaultMsg;
          waLink.setAttribute('href', buildWhatsAppHref(currentMsg));
          mailLink.setAttribute(
            'href',
            buildMailtoHref(`Cotización ${subject} — Ezka Motors`, currentMsg)
          );
        });
      }

      if (form) {
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          const rawMessage = String(new FormData(form).get('message') || defaultMsg).trim();
          const message = escapeHtml(rawMessage);
          const waHref = buildWhatsAppHref(rawMessage);
          const mailHref = buildMailtoHref(
            `Cotización ${subject} — Ezka Motors`,
            rawMessage
          );

          bodyEl.innerHTML = `
            <div class="demo-confirmation" role="status">
              <p class="demo-confirmation__title">Mensaje listo para enviar</p>
              <p class="demo-confirmation__meta">
                <strong>WhatsApp:</strong> ${escapeHtml(showroom.phone)}<br />
                <strong>Correo:</strong> ${escapeHtml(showroom.email)}<br />
                <strong>Mensaje:</strong> "${message}"
              </p>
            </div>
            <div class="modal-actions">
              <a
                class="btn btn--gradient"
                href="${escapeHtml(waHref)}"
                target="_blank"
                rel="noopener noreferrer"
              >Abrir en WhatsApp</a>
              <a
                class="btn btn--outline"
                href="${escapeHtml(mailHref)}"
              >Enviar por correo</a>
              <button type="button" class="btn btn--dark" data-modal-inline-close>Cerrar</button>
            </div>
          `;
        });
      }
    }

    /**
     * Renders an interactive financing estimator modal ("Elige cómo pagar").
     *
     * @returns {void}
     */
    function renderFinancingModal() {
      const models = EzkaApp.data.MODELS;
      setContent(
        'Financiamiento',
        'Simula tu forma de pago',
        `
          <p>Calcula una cuota referencial o solicita evaluación de tu auto usado como parte de pago.</p>
          <form class="demo-form" data-financing-form>
            <div class="form-field">
              <label for="fin-model">Modelo</label>
              <select id="fin-model" name="modelId">
                <option value="ev6-ii">Skyworth EV6 II (${escapeHtml(models['ev6-ii'].priceLabel)})</option>
                <option value="baw-212">BAW 212 (${escapeHtml(models['baw-212'].priceLabel)})</option>
              </select>
            </div>
            <div class="demo-form__row">
              <div class="form-field">
                <label for="fin-entry">Entrada referencial (%)</label>
                <select id="fin-entry" name="entryPct">
                  <option value="20">20%</option>
                  <option value="30" selected>30%</option>
                  <option value="40">40%</option>
                  <option value="50">50%</option>
                </select>
              </div>
              <div class="form-field">
                <label for="fin-term">Plazo (meses)</label>
                <select id="fin-term" name="months">
                  <option value="36">36 meses</option>
                  <option value="48">48 meses</option>
                  <option value="60" selected>60 meses</option>
                </select>
              </div>
            </div>
            <div class="demo-confirmation" data-financing-summary aria-live="polite"></div>
            <div class="modal-actions">
              <button
                type="button"
                class="btn btn--dark"
                data-switch-modal="test-drive"
              >
                Agendar asesoría en showroom
              </button>
              <a
                class="btn btn--gradient"
                href="${escapeHtml(EzkaApp.data.SHOWROOM.whatsappUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                data-financing-wa-link
              >
                Cotizar por WhatsApp
              </a>
            </div>
          </form>
          ${renderContactCardHtml()}
          <p class="modal-dialog__notice">
            Cálculo referencial; no incluye seguro ni condiciones finales de la entidad financiera.
          </p>
        `
      );

      const form = bodyEl.querySelector('[data-financing-form]');
      const summary = bodyEl.querySelector('[data-financing-summary]');
      const waLink = bodyEl.querySelector('[data-financing-wa-link]');
      if (!form || !summary) return;

      const updateEstimate = () => {
        const modelId = form.elements.modelId.value;
        const entryPct = Number(form.elements.entryPct.value) / 100;
        const months = Number(form.elements.months.value);
        const model = models[modelId] || models['ev6-ii'];

        const entryAmount = model.basePrice * entryPct;
        const principal = model.basePrice - entryAmount;
        // Standard indicative 11.5% annual rate for local prototype illustration
        const monthlyRate = 0.115 / 12;
        const monthlyPayment =
          (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));

        summary.innerHTML = `
          <p class="demo-confirmation__title">Cuota referencial estimada: ${formatUsd(monthlyPayment)} / mes</p>
          <p class="demo-confirmation__meta">
            <strong>Precio base:</strong> ${formatUsd(model.basePrice)}<br />
            <strong>Entrada (${Math.round(entryPct * 100)}%):</strong> ${formatUsd(entryAmount)} (tu auto usado puede cubrir parte o el total)
          </p>
        `;

        if (waLink) {
          const quoteMsg = `Hola Ezka Motors, quiero cotizar financiamiento para el ${model.name} con ${Math.round(entryPct * 100)}% de entrada a ${months} meses.`;
          waLink.setAttribute('href', buildWhatsAppHref(quoteMsg));
        }
      };

      form.addEventListener('change', updateEstimate);
      updateEstimate();
    }

    /**
     * Renders vehicle details modal from `EzkaApp.data.MODELS`, including
     * verified technical specifications and a direct PDF spec-sheet download.
     *
     * @param {string} modelId - Model key (`ev6-ii` or `baw-212`).
     * @returns {void}
     */
    function renderModelModal(modelId) {
      const model = EzkaApp.data.MODELS[modelId] || EzkaApp.data.MODELS['baw-212'];
      const eyebrow = model.version ? `Ficha técnica · ${model.version}` : 'Ficha técnica';
      const specsHtml = model.specs
        .map(
          (spec) => `
            <div class="modal-spec-item">
              <span class="modal-spec-item__label">${escapeHtml(spec.label)}</span>
              <span class="modal-spec-item__value">${escapeHtml(spec.value)}</span>
            </div>
          `
        )
        .join('');

      const downloadActionHtml = model.specSheet
        ? `
            <a
              class="btn btn--outline"
              href="${escapeHtml(model.specSheet.url)}"
              download="${escapeHtml(model.specSheet.filename)}"
              target="_blank"
              rel="noopener"
            >
              <svg
                class="od-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Descargar ficha técnica (PDF)
            </a>
          `
        : '';

      setContent(
        eyebrow,
        model.name,
        `
          <p>${escapeHtml(model.tagline)}</p>
          <div class="modal-spec-list">${specsHtml}</div>
          <div class="modal-actions">
            <button
              type="button"
              class="btn btn--dark"
              data-switch-modal="test-drive"
              data-switch-model="${escapeHtml(model.name)}"
            >
              Agenda tu prueba
            </button>
            <button
              type="button"
              class="btn btn--muted"
              data-switch-modal="whatsapp"
              data-switch-model="${escapeHtml(model.name)}"
            >
              Cotiza por WhatsApp
            </button>
            ${downloadActionHtml}
          </div>
        `
      );
    }

    /**
     * Renders a pillar detail modal (Asia Motors, Garantía, Repuestos).
     *
     * @param {string} pillarId - Pillar key.
     * @returns {void}
     */
    function renderPillarModal(pillarId) {
      const pillar = EzkaApp.data.PILLARS[pillarId] || EzkaApp.data.PILLARS.respaldo;
      const itemsHtml = pillar.points
        .map((pt) => `<div class="modal-spec-item">${escapeHtml(pt)}</div>`)
        .join('');

      setContent(
        pillar.eyebrow,
        pillar.title,
        `
          <p>${escapeHtml(pillar.summary)}</p>
          <div class="demo-form">${itemsHtml}</div>
          ${renderContactCardHtml()}
          <div class="modal-actions">
            <button type="button" class="btn btn--dark" data-switch-modal="test-drive">
              Agenda tu visita
            </button>
            <button
              type="button"
              class="btn btn--muted"
              data-switch-modal="whatsapp"
              data-switch-model="${escapeHtml(pillar.title)}"
            >
              Cotiza por WhatsApp
            </button>
          </div>
        `
      );
    }

    /**
     * Renders the EV onboarding guide modal.
     *
     * @returns {void}
     */
    function renderGuideModal() {
      const guide = EzkaApp.data.EV_GUIDE;
      const cardsHtml = guide.sections
        .map(
          (sec) => `
            <div class="modal-spec-item">
              <span class="modal-spec-item__value">${escapeHtml(sec.label)}</span>
              <span class="modal-spec-item__label">${escapeHtml(sec.value)}</span>
            </div>
          `
        )
        .join('');

      setContent(
        guide.eyebrow,
        guide.title,
        `
          <p>${escapeHtml(guide.summary)}</p>
          <div class="demo-form">${cardsHtml}</div>
          <div class="modal-actions">
            <button
              type="button"
              class="btn btn--dark"
              data-switch-modal="test-drive"
              data-switch-model="Skyworth EV6 II"
            >
              Prueba el EV6 II
            </button>
          </div>
        `
      );
    }

    /**
     * Renders the expanded answer for a selected FAQ item.
     *
     * @param {string} faqId - FAQ identifier.
     * @returns {void}
     */
    function renderFaqModal(faqId) {
      const item = EzkaApp.data.FAQ_BY_ID[faqId];
      if (!item) return;

      const isShowroomFaq = faqId === 'showroom-quito';
      const contactExtraHtml = isShowroomFaq ? renderContactCardHtml() : '';
      const directionsBtnHtml = isShowroomFaq
        ? `
            <a
              class="btn btn--outline"
              href="${escapeHtml(EzkaApp.data.SHOWROOM.directionsUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cómo llegar
            </a>
          `
        : '';

      setContent(
        'Pregunta frecuente',
        item.question,
        `
          <p><strong>${escapeHtml(item.shortAnswer)}</strong></p>
          <p class="modal-dialog__paragraph">${escapeHtml(item.detail)}</p>
          ${contactExtraHtml}
          <div class="modal-actions">
            <button type="button" class="btn btn--dark" data-switch-modal="test-drive">
              Agenda tu prueba
            </button>
            ${directionsBtnHtml}
            <button type="button" class="btn btn--muted" data-modal-inline-close>
              Cerrar
            </button>
          </div>
        `
      );
    }

    /**
     * Renders a prototype notice for external social media links along with
     * direct official contact channels.
     *
     * @param {string} network - Social network name.
     * @returns {void}
     */
    function renderSocialModal(network) {
      const label = network || 'Redes sociales';
      setContent(
        'Canales oficiales',
        `Ezka Motors en ${label}`,
        `
          <p>Conecta con Ezka Motors Ecuador en ${escapeHtml(label)} o contáctanos directamente para conocer más sobre el Skyworth EV6 II y el BAW 212.</p>
          ${renderContactCardHtml()}
          <div class="modal-actions">
            <button
              type="button"
              class="btn btn--gradient"
              data-switch-modal="whatsapp"
              data-switch-model="Consulta desde ${escapeHtml(label)}"
            >
              Cotiza por WhatsApp
            </button>
            <button type="button" class="btn btn--dark" data-modal-inline-close>Cerrar</button>
          </div>
        `
      );
    }

    /**
     * Opens the modal dialog for the given interaction type.
     *
     * @param {string} type - Modal type key.
     * @param {HTMLElement} [trigger] - Element that initiated opening.
     * @returns {void}
     */
    function open(type, trigger) {
      if (trigger && !backdrop.contains(trigger)) {
        // If triggered from inside the mobile drawer (which closes on click),
        // return focus to the visible menu button once this modal closes.
        lastTrigger = trigger.closest('[data-drawer]')
          ? document.querySelector('[data-drawer-open]')
          : trigger;
      }

      const modelName = trigger ? trigger.getAttribute('data-model') || trigger.getAttribute('data-switch-model') : '';
      const modelId = trigger ? trigger.getAttribute('data-model-id') : '';
      const pillarId = trigger ? trigger.getAttribute('data-pillar-id') : '';
      const faqId = trigger ? trigger.getAttribute('data-faq-id') : '';
      const network = trigger ? trigger.getAttribute('data-network') : '';

      switch (type) {
        case 'test-drive':
          renderTestDriveModal(modelName);
          break;
        case 'whatsapp':
          renderWhatsAppModal(modelName);
          break;
        case 'financing':
          renderFinancingModal();
          break;
        case 'model':
          renderModelModal(modelId);
          break;
        case 'pillar':
          renderPillarModal(pillarId);
          break;
        case 'guide':
          renderGuideModal();
          break;
        case 'faq':
          renderFaqModal(faqId);
          break;
        case 'social':
          renderSocialModal(network);
          break;
        default:
          return;
      }

      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-modal-open');

      // Move focus to the first interactive element inside the dialog
      const firstFocusable = dialog.querySelector(FOCUSABLE_SELECTOR);
      if (firstFocusable) {
        firstFocusable.focus();
      }
    }

    // Internal modal transitions (e.g., Model detail -> Test drive form)
    bodyEl.addEventListener('click', (event) => {
      const closeTarget = event.target.closest('[data-modal-inline-close]');
      if (closeTarget) {
        close();
        return;
      }

      const switchTarget = event.target.closest('[data-switch-modal]');
      if (switchTarget) {
        const nextType = switchTarget.getAttribute('data-switch-modal');
        open(nextType, switchTarget);
      }
    });

    closeBtn.addEventListener('click', close);

    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        close();
      }
    });

    // Global Escape and focus-trap handler while modal is active
    document.addEventListener('keydown', (event) => {
      if (!backdrop.classList.contains('is-open')) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }

      if (event.key === 'Tab') {
        const focusables = Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR));
        if (!focusables.length) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    return { open, close };
  }

  EzkaApp.modals = {
    createModalController,
  };
})(window);
