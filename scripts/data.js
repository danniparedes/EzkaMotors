/**
 * @file scripts/data.js
 * @description Structured domain data for the Ezka Motors landing page.
 * Exports `window.EzkaApp.data` containing vehicle specifications, route
 * carousel slides, value-pillar details, multi-page FAQ entries, EV guide
 * highlights, and Quito showroom contact information.
 */

(function registerEzkaData(global) {
  'use strict';

  const EzkaApp = (global.EzkaApp = global.EzkaApp || {});

  /**
   * Slides for the "¿Cómo es tu ruta?" showcase carousel.
   * Slide 0 reproduces the default BAW 212 off-road state from the reference.
   */
  const ROUTE_SLIDES = [
    {
      index: 0,
      title: 'Fuera del asfalto',
      subtitle: 'BAW 212 / 4x4',
      modelId: 'baw-212',
    },
    {
      index: 1,
      title: 'Ciudad y carretera',
      subtitle: 'EV6 II / 100% Eléctrico',
      modelId: 'ev6-ii',
    },
  ];

  /**
   * Vehicle catalog used by model detail modals, financing calculator,
   * and test-drive scheduling.
   */
  const MODELS = {
    'ev6-ii': {
      id: 'ev6-ii',
      name: 'Skyworth EV6 II',
      shortName: 'EV6 II',
      basePrice: 26990,
      priceLabel: 'Desde $26.990',
      tagline:
        'SUV 100% eléctrico con amplia autonomía, descarga externa V2L y espacio familiar.',
      specSheet: {
        url: 'assets/docs/ficha-tecnica-skyworth-ev6-ii.pdf',
        filename: 'Ficha-Tecnica-Skyworth-EV6-II.pdf',
      },
      specs: [
        { label: 'Precio referencial', value: 'Desde $26.990' },
        { label: 'Autonomía eléctrica', value: '430 km' },
        { label: 'Potencia / Torque', value: '170 kW / 310 N·m' },
        { label: 'Aceleración 0–100 km/h', value: '7,9 s (máx. 150 km/h)' },
        { label: 'Batería', value: 'Litio ternario 54,75 kWh (térmica)' },
        { label: 'Carga y energía externa', value: 'Lenta 9 h · Rápida · V2L (CA)' },
        { label: 'Consumo energético', value: '14,5 kWh / 100 km' },
        { label: 'Maletero', value: '467 – 1.141 L' },
        { label: 'Equipamiento', value: 'Pantalla táctil 12,8" · LED · Cámara HD' },
        { label: 'Importador', value: 'Asia Motors Ecuador' },
      ],
    },
    'baw-212': {
      id: 'baw-212',
      name: 'BAW 212',
      shortName: 'BAW 212',
      version: 'Versión Machinist',
      basePrice: 54990,
      priceLabel: 'Desde $54.990',
      tagline:
        'Todoterreno 4x4 con chasis de largueros y bloqueos de diferencial para rutas exigentes.',
      specSheet: {
        url: 'assets/docs/ficha-tecnica-baw-212.pdf',
        filename: 'Ficha-Tecnica-BAW-212-Machinist.pdf',
      },
      specs: [
        { label: 'Precio referencial', value: 'Desde $54.990' },
        { label: 'Motor y transmisión', value: '2.0T Turbo · Automática 8AT' },
        { label: 'Potencia / Torque', value: '252 HP / 410 N·m' },
        { label: 'Tracción y bloqueos', value: '4x4 Part-Time · Dif. central y trasero' },
        { label: 'Modos de conducción', value: '8 modos (Nieve, Arena, Rocas, Lodo, Vadeo)' },
        { label: 'Capacidad de vadeo', value: '850 mm (despeje 235 mm)' },
        { label: 'Maletero / Remolque', value: '450 L / hasta 2,5 T' },
        { label: 'Interior y pantallas', value: 'Clúster 10,25" · Táctil 12,3" · Carga 50 W' },
        { label: 'Garantía oficial', value: '5 años o 150.000 km' },
        { label: 'Respaldo', value: 'Asia Motors Ecuador' },
      ],
    },
  };

  /**
   * Detail views for the three value-proposition pillars.
   */
  const PILLARS = {
    respaldo: {
      eyebrow: 'Asesoría y respaldo',
      title: 'Respaldo Asia Motors',
      summary:
        'Ezka Motors opera con el respaldo directo de Asia Motors en Ecuador, garantizando procesos transparentes desde la prueba de manejo hasta el acompañamiento postventa.',
      points: [
        'Importación directa y homologación oficial para Ecuador.',
        'Asesoría personalizada en selección de modelo, carga eléctrica y financiamiento.',
        'Atención presencial en Av. Eloy Alfaro N33-231 y Av. 6 de Diciembre, Edificio Monasterio Plaza, PB (Quito), por WhatsApp (+593 96 282 5736) y correo (ventas@ezkamotors.com).',
      ],
    },
    garantia: {
      eyebrow: 'Protección oficial',
      title: 'Garantía de fábrica',
      summary:
        'Cada vehículo cuenta con cobertura oficial de fábrica y seguimiento técnico programado para resguardar el rendimiento de tu inversión.',
      points: [
        'Cobertura oficial de fábrica (5 años o 150.000 km en el BAW 212) para tren motriz y sistemas eléctricos de alto voltaje.',
        'Plan de mantenimientos preventivos claros y transparentes.',
        'Diagnóstico especializado con equipos aprobados por el fabricante.',
      ],
    },
    repuestos: {
      eyebrow: 'Talleres y repuestos',
      title: 'Repuestos originales',
      summary:
        'Disponemos de inventario local de repuestos originales y talleres equipados con técnicos capacitados en movilidad eléctrica y vehículos 4x4.',
      points: [
        'Stock local de piezas de mantenimiento y componentes de alta rotación.',
        'Técnicos certificados en sistemas de alto voltaje y tracción 4x4.',
        'Citas programadas de taller para minimizar tiempos de espera.',
      ],
    },
  };

  /**
   * Three FAQ pages (3 cards per page) backing the lower FAQ carousel.
   * Page 0 matches the exact three cards displayed in the reference mockup.
   */
  const FAQ_PAGES = [
    [
      {
        id: 'autonomia',
        question: '¿Qué autonomía tiene el EV6 II?',
        shortAnswer: '430 km.',
        image: 'assets/images/faq/faq-ev6-range.jpg',
        alt: 'Conductora sonriendo al volante del Skyworth EV6 II',
        width: 1000,
        height: 562,
        detail:
          'El Skyworth EV6 II ofrece hasta 430 km de autonomía con una sola carga, ideal para recorridos urbanos diarios en Quito y viajes interprovinciales planificados.',
      },
      {
        id: 'origen',
        question: '¿De donde vienen los vehículos?',
        shortAnswer: 'China, importa Asia Motors',
        image: 'assets/images/faq/faq-ev6-origin.jpg',
        alt: 'Vista posterior tres cuartos del SUV eléctrico Skyworth EV6 II',
        width: 1046,
        height: 679,
        detail:
          'Los vehículos provienen de fabricantes líderes en China (Skyworth y BAW) y son importados oficialmente a Ecuador con el respaldo comercial y técnico de Asia Motors.',
      },
      {
        id: 'bateria',
        question: '¿Qué tipo de batería usa?',
        shortAnswer: 'Litio ternario de 54,75 kWh.',
        image: 'assets/images/faq/faq-ev6-battery.jpg',
        alt: 'Técnico revisando el compartimiento eléctrico del Skyworth EV6 II',
        width: 1600,
        height: 1067,
        detail:
          'El EV6 II equipa una batería de litio ternario de 54,75 kWh con gestión térmica inteligente, consumo referencial de 14,5 kWh/100 km y descarga externa V2L (CA) para ofrecer alta eficiencia y durabilidad.',
      },
    ],
    [
      {
        id: 'carga-casa',
        question: '¿Cómo cargo el EV6 II en casa?',
        shortAnswer: 'Carga lenta en 9 horas + descarga V2L.',
        image: 'assets/images/editorial/editorial-ev-charging.jpg',
        alt: 'Conexión de cargador eléctrico al puerto del vehículo',
        width: 1200,
        height: 801,
        detail:
          'El Skyworth EV6 II incluye puerto de carga lenta (9 horas para carga completa en domicilio), puerto de carga rápida y descarga externa V2L (CA) para alimentar equipos eléctricos. Nuestro equipo de asesoría te orienta con la instalación en casa.',
      },
      {
        id: 'parte-de-pago',
        question: '¿Reciben mi auto usado?',
        shortAnswer: 'Sí, como parte de pago.',
        image: 'assets/images/editorial/editorial-financing.jpg',
        alt: 'Asesor comercial conversando con clientes en el concesionario',
        width: 1800,
        height: 1013,
        detail:
          'Evaluamos tu vehículo usado en nuestro showroom de Quito para aplicarlo como entrada en la compra de tu nuevo Skyworth EV6 II o BAW 212.',
      },
      {
        id: 'vadeo-baw',
        question: '¿Qué capacidades tiene el BAW 212?',
        shortAnswer: '252 HP, 410 N·m y vadeo de 850 mm.',
        image: 'assets/images/route/route-baw-212.jpg',
        alt: 'BAW 212 4x4 recorriendo terreno de montaña',
        width: 1600,
        height: 1068,
        detail:
          'El BAW 212 versión Machinist combina un motor 2.0T Turbo de 252 HP y 410 N·m con transmisión automática 8AT, tracción 4x4 conectable, bloqueos de diferencial central y trasero, 8 modos de conducción, 850 mm de vadeo y garantía oficial de 5 años o 150.000 km.',
      },
    ],
    [
      {
        id: 'test-drive-requisitos',
        question: '¿Qué necesito para el test drive?',
        shortAnswer: 'Solo tu licencia vigente.',
        image: 'assets/images/faq/faq-ev6-range.jpg',
        alt: 'Prueba de manejo en el Skyworth EV6 II',
        width: 1000,
        height: 562,
        detail:
          'Agenda tu día y modelo preferido en línea o por WhatsApp al +593 96 282 5736. Confirmaremos tu horario y solo deberás acudir a nuestro showroom en Av. Eloy Alfaro N33-231 y Av. 6 de Diciembre, Edificio Monasterio Plaza, PB, Quito, con tu licencia de conducir vigente.',
      },
      {
        id: 'mantenimiento-ev',
        question: '¿Requiere mucho mantenimiento?',
        shortAnswer: 'Menor desgaste que un auto a combustión.',
        image: 'assets/images/faq/faq-ev6-battery.jpg',
        alt: 'Inspección técnica en taller autorizado Ezka Motors',
        width: 1600,
        height: 1067,
        detail:
          'Al contar con menos piezas móviles y frenado regenerativo, el EV6 II reduce notablemente las visitas al taller y los costos operativos frente a un vehículo convencional.',
      },
      {
        id: 'showroom-quito',
        question: '¿Dónde puedo ver los modelos?',
        shortAnswer: 'Av. Eloy Alfaro N33-231 y Av. 6 de Diciembre.',
        image: 'assets/images/faq/faq-ev6-origin.jpg',
        alt: 'Skyworth EV6 II exhibido en exterior',
        width: 1046,
        height: 679,
        detail:
          'Te esperamos en Av. Eloy Alfaro N33-231 y Av. 6 de Diciembre. Edificio Monasterio Plaza, PB, Quito. Atendemos de lunes a viernes de 09h00 a 18h00 y sábados de 10h00 a 13h00. También puedes escribirnos por WhatsApp al +593 96 282 5736 o al correo ventas@ezkamotors.com.',
      },
    ],
  ];

  /**
   * Flat lookup map of all FAQ items by ID for fast modal rendering.
   */
  const FAQ_BY_ID = FAQ_PAGES.flat().reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {});

  /**
   * EV onboarding guide content for "¿Tu primer eléctrico?".
   */
  const EV_GUIDE = {
    eyebrow: 'Movilidad eléctrica',
    title: 'Guía para tu primer eléctrico',
    summary:
      'Cambiar a un SUV 100% eléctrico es más sencillo de lo que imaginas. Aquí resumimos los tres pilares para tu uso diario en Ecuador.',
    sections: [
      {
        label: '1. Carga diaria sin complicaciones',
        value:
          'Conecta en casa durante la noche (carga lenta de 9 horas) y aprovecha el puerto de carga rápida y la descarga externa V2L (CA) cuando lo necesites.',
      },
      {
        label: '2. Autonomía de hasta 430 km',
        value:
          'Cubre cómodamente tus trayectos semanales en Quito y escapadas de fin de semana.',
      },
      {
        label: '3. Ahorro en operación',
        value:
          'Menor costo por kilómetro (14,5 kWh/100 km) y mantenimientos simplificados con respaldo local.',
      },
    ],
  };

  /**
   * Quito showroom details mirrored from the reference design.
   */
  const SHOWROOM = {
    name: 'Showroom Ezka Motors Quito',
    address:
      'Av. Eloy Alfaro N33-231 y Av. 6 de Diciembre. Edificio Monasterio Plaza, PB.',
    phone: '+593 96 282 5736',
    phoneHref: '+593962825736',
    whatsappUrl: 'https://wa.me/593962825736',
    email: 'ventas@ezkamotors.com',
    hoursWeek: 'De lunes a viernes, de 09h00 a 18h00',
    hoursSaturday: 'Sábados, de 10h00 a 13h00',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=-0.18673463670402088,-78.47966124421569&travelmode=driving',
  };

  EzkaApp.data = {
    ROUTE_SLIDES,
    MODELS,
    PILLARS,
    FAQ_PAGES,
    FAQ_BY_ID,
    EV_GUIDE,
    SHOWROOM,
  };
})(window);
