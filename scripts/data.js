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
      priceLabel: 'Desde $26.990 + IVA',
      tagline: 'SUV 100% eléctrico con amplia autonomía y espacio familiar.',
      specs: [
        { label: 'Precio referencial', value: 'Desde $26.990 + IVA' },
        { label: 'Autonomía', value: '430 km' },
        { label: 'Potencia', value: '170 kW' },
        { label: 'Batería', value: 'Litio ternario 54,75 kWh' },
        { label: 'Maletero', value: 'Desde 467 L' },
        { label: 'Importador', value: 'Asia Motors Ecuador' },
      ],
    },
    'baw-212': {
      id: 'baw-212',
      name: 'BAW 212',
      shortName: 'BAW 212',
      basePrice: 54990,
      priceLabel: 'Desde $54.990 + IVA',
      tagline: 'Todoterreno 4x4 diseñado para rutas exigentes fuera del asfalto.',
      specs: [
        { label: 'Precio referencial', value: 'Desde $54.990 + IVA' },
        { label: 'Potencia', value: '252 HP' },
        { label: 'Torque máximo', value: '410 N·m' },
        { label: 'Capacidad de vadeo', value: '850 mm' },
        { label: 'Tracción', value: '4x4 con modos todoterreno' },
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
        'Atención presencial en nuestro showroom de Quito y canales digitales.',
      ],
    },
    garantia: {
      eyebrow: 'Protección oficial',
      title: 'Garantía de fábrica',
      summary:
        'Cada vehículo cuenta con cobertura oficial de fábrica y seguimiento técnico programado para resguardar el rendimiento de tu inversión.',
      points: [
        'Cobertura oficial para tren motriz y sistemas eléctricos de alto voltaje.',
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
        width: 1000,
        height: 647,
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
          'El EV6 II equipa una batería de litio ternario de 54,75 kWh con gestión térmica optimizada para ofrecer alta densidad energética, durabilidad y carga eficiente.',
      },
    ],
    [
      {
        id: 'carga-casa',
        question: '¿Cómo cargo el EV6 II en casa?',
        shortAnswer: 'Cargador doméstico AC 220V.',
        image: 'assets/images/editorial/editorial-ev-charging.jpg',
        alt: 'Conexión de cargador eléctrico al puerto del vehículo',
        width: 1200,
        height: 801,
        detail:
          'Puedes instalar un punto de carga doméstico AC en tu domicilio y recargar durante la noche con comodidad. Nuestro equipo de asesoría te orienta con los requisitos eléctricos.',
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
          'El BAW 212 combina un motor de 252 HP y 410 N·m con tracción 4x4 y 850 mm de capacidad de vadeo, pensado para caminos exigentes y expediciones fuera del asfalto.',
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
          'Agenda tu día y modelo preferido en línea. Confirmaremos tu horario y solo deberás acudir a nuestro showroom en Quito con tu licencia de conducir vigente.',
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
        shortAnswer: 'Av. Eloy Alfaro y 6 de Diciembre.',
        image: 'assets/images/faq/faq-ev6-origin.jpg',
        alt: 'Skyworth EV6 II exhibido en exterior',
        width: 1000,
        height: 647,
        detail:
          'Te esperamos en Edificio Monasterio, planta baja, Quito. Atendemos de lunes a viernes de 09h00 a 18h00 y sábados de 10h00 a 13h00.',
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
        value: 'Conecta en casa durante la noche y despierta cada mañana con carga completa.',
      },
      {
        label: '2. Autonomía real de 430 km',
        value: 'Cubre cómodamente tus trayectos semanales en Quito y escapadas de fin de semana.',
      },
      {
        label: '3. Ahorro en operación',
        value: 'Menor costo por kilómetro y mantenimientos simplificados con respaldo local.',
      },
    ],
  };

  /**
   * Quito showroom details mirrored from the reference design.
   */
  const SHOWROOM = {
    name: 'Showroom Ezka Motors Quito',
    address: 'Av. Eloy Alfaro y 6 de Diciembre, Edificio Monasterio, planta baja, Quito.',
    phone: '099 747 0225',
    phoneHref: '+593997470225',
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
