import type { SaasLang } from '../types/lang';

export type ProblemTile = { line1: string; line2: string };
export type PlatformVisualCopy = {
  rucLine: string;
  poEvents7d: string;
  erp: string;
  inxora: string;
  riskRules: string;
};
export type Copy = {
  app: {
    skip: string;
    backToHome: string;
    openComplaintsBookForm: string;
    langShortEs: string;
    langShortEn: string;
    langShortPt: string;
    langAria: string;
  };
  doc: { title: string; description: string };
  nav: {
    product: string;
    platform: string;
    how: string;
    results: string;
    pricing: string;
    login: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    ariaLabelNav: string;
  };
  hero: {
    h1Line1: string;
    h1Em: string;
    sub: string;
    ctaHow: string;
    ctaDemo: string;
    play: string;
    socialProof: string;
  };
  metrics: {
    tag: string;
    titleLead: string;
    titleAccent: string;
    titleSuffix?: string;
    sub: string;
    trust: string[];
    cards: { stat: string; label: string; desc: string }[];
  };
  steps: {
    tag: string;
    /** Inicio del titular en color vino (p. ej. «Tres pasos») */
    titleAccent: string;
    /** Resto del titular en navy */
    titleRest: string;
    sub: string;
    list: { label: string; title: string; body: string }[];
  };
  platform: {
    tag: string;
    titleLead: string;
    titleAccent: string;
    /** Texto opcional después del acento (p. ej. “ apart” en inglés) */
    titleSuffix?: string;
    sub: string;
    ctaPrimary: string;
    visual: PlatformVisualCopy;
    /** `image`: ruta bajo `public/` (p. ej. `/capturas/kyc.png`). Si falta, se usa el mini-visual CSS. */
    items: { title: string; body: string; image?: string }[];
  };
  problem: {
    tag: string;
    h2Line1: string;
    h2Em: string;
    p: string;
    visualCaption: string;
    tiles: [ProblemTile, ProblemTile, ProblemTile, ProblemTile, ProblemTile, ProblemTile];
    points: { title: string; body: string }[];
  };
  faq: { tag: string; h2: string; h2em: string; items: { q: string; a: string }[] };
  pricing: {
    tag: string;
    h2: string;
    h2em: string;
    sub: string;
    perMonth: string;
    popular: string;
    commission: string;
    sliderRegion: string;
    sliderRole: string;
    sliderPrev: string;
    sliderNext: string;
    sliderDot: string;
    plans: {
      id: 'starter' | 'growth' | 'enterprise';
      codeLabel: string;
      name: string;
      priceLine: string;
      sub: string;
      features: string[];
      commission: string;
      cta: string;
    }[];
  };
  cta: {
    badge: string;
    h2Line1: string;
    h2Line2Lead: string;
    h2Line2Brand: string;
    h2Line2Suffix: string;
    p: string;
    cta1: string;
  };
  /** Mensajes prellenados para wa.me (+51 913 087 207) según el CTA */
  whatsapp: {
    demo: string;
    expert: string;
    sales: string;
  };
  footer: {
    blurb: string;
    phone: string;
    email: string;
    address: string;
    mapIframeTitle: string;
    openInMaps: string;
    colEmpresa: string;
    colCategorias: string;
    colEnlaces: string;
    empresa: [string, string, string, string];
    categorias: [string, string, string, string];
    enlaces: [string, string, string, string, string, string];
    libroAlt: string;
    rights: string;
    developedBy: string;
  };
};

const es: Copy = {
  app: {
    skip: 'Saltar al contenido',
    backToHome: '← Volver al inicio',
    openComplaintsBookForm: 'Abrir formulario en inxora.com',
    langShortEs: 'ES',
    langShortEn: 'EN',
    langShortPt: 'PT',
    langAria: 'Seleccionar idioma',
  },
  doc: {
    title: 'INXORA — Centraliza tus proveedores industriales',
    description:
      'INXORA es un SRM (Supplier Relationship Management, gestión de relaciones con proveedores) para compras industriales. Centraliza registro, evaluación, OC, contratos, pagos y riesgo por proveedor, con visibilidad y trazabilidad de extremo a extremo.',
  },
  nav: {
    product: 'Producto',
    platform: 'Plataforma',
    how: 'Cómo funciona',
    results: 'Resultados',
    pricing: 'Precios',
    login: 'Iniciar sesión',
    cta: 'Solicitar demo',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    ariaLabelNav: 'Navegación principal',
  },
  hero: {
    h1Line1: 'Control total sobre tus proveedores',
    h1Em: 'Sin Excel, sin riesgos ocultos.',
    sub: 'INXORA es un SRM para equipos de compras industriales. Centraliza evaluaciones, contratos y pagos en un solo panel. Recupera la trazabilidad de tu cadena de suministro hoy.',
    ctaHow: 'Cómo lo hacemos',
    ctaDemo: 'Solicita una demo',
    play: 'Ver el producto en 60 s',
    socialProof:
      'Elegido por equipos de Operaciones, adoptado por compañías líderes de la industria en Latinoamérica',
  },
  metrics: {
    tag: 'Sobre resultados con INXORA',
    titleLead: 'Plataforma con datos, ',
    titleAccent: 'diseñada para acelerar',
    titleSuffix: ' la compra industrial',
    sub: 'Todo en un solo panel: reducción de ciclos, más proveedores evaluados, trazabilidad total y puesta en marcha en semanas, no en trimestres.',
    trust: ['Metalcorp', 'Industrias B', 'Valtec', 'Nordika', 'Promind'],
    cards: [
      { stat: '−42%', label: 'Tiempo de ciclo de OC', desc: 'De la solicitud a la OC aprobada al proveedor.' },
      { stat: '+3.2x', label: 'Proveedores evaluados', desc: 'Más cobertura de evaluación con el mismo equipo.' },
      { stat: '100%', label: 'Trazabilidad auditable', desc: 'Cada paso con autoría y registro de tiempo.' },
      { stat: '30d', label: 'Go-live promedio', desc: 'Onboarding, datos y formación incluidas.' },
    ],
  },
  steps: {
    tag: 'Cómo funciona INXORA',
    titleAccent: 'Tres pasos',
    titleRest: ' hacia el control de tus proveedores',
    sub: 'De la carga de datos a la trazabilidad: te acompañamos con Customer Success. La mayoría de clientes queda en producción en menos de 30 días.',
    list: [
      {
        label: 'Paso 1',
        title: 'Conecta fuentes e importa proveedores',
        body: 'Carga listados desde Excel o ERP, conecta vía API o carga asistida. Deduplicamos, normalizamos y dejamos tu base unificada.',
      },
      {
        label: 'Paso 2',
        title: 'Activa evaluación y criterios de compra',
        body: 'Configura scoring, riesgo y aprobaciones. El proveedor completa su ficha; tu equipo mantiene el gobierno y la auditoría de cada evento.',
      },
      {
        label: 'Paso 3',
        title: 'Opera, paga y monitorea en un solo flujo',
        body: 'Emite OC, versiona contratos, ejecuta pagos y mide ahorro. Reportes, alertas y SRM: gestión de relación con proveedores para fortalecer a tus mejores suministradores.',
      },
    ],
  },
  platform: {
    tag: 'Plataforma',
    titleLead: 'Capacidades que hacen diferente a ',
    titleAccent: 'INXORA',
    sub: 'Más allá de un repositorio de proveedores: reglas, integraciones, analítica y trazabilidad con la seguridad que exige un entorno B2B industrial.',
    ctaPrimary: 'Hablar con un experto',
    visual: {
      rucLine: 'RUC / proveedor',
      poEvents7d: 'Eventos de OC (7d)',
      erp: 'ERP',
      inxora: 'INXORA',
      riskRules: 'Riesgo · reglas',
    },
    items: [
      { title: 'Registro y evaluación', body: 'KYC, documentos, certificaciones y scoring en un solo flujo, sin hojas sueltas.' },
      { title: 'Órdenes de compra', body: 'Emisión, aprobación y vinculación a ERP con historial y versionado de cada OC.' },
      { title: 'Contratos activos', body: 'Plazos, cláusulas, SLAs y renegociación bajo un mismo techo, con avisos.' },
      { title: 'Pagos y conciliación', body: 'Factura vs. OC, circuitos de pago y conciliación bancaria sin fricción.' },
      { title: 'Riesgo y compliance', body: 'Radar de indicadores, alertas y trazas para auditoría y terceros de control.' },
      { title: 'Cuenta proveedor (SRM)', body: 'Relación, actividades y seguimiento: cada proveedor con su espacio dedicado.' },
    ],
  },
  problem: {
    tag: '01 · El problema',
    h2Line1: 'Tu equipo de compras opera a ciegas.',
    h2Em: 'Y eso tiene un costo.',
    p: 'Hojas de cálculo desperdigadas, documentos en correos, proveedores sin evaluación formal. Cuando un pedido se frena, nadie sabe dónde.',
    visualCaption: 'Antes de INXORA — datos fragmentados',
    tiles: [
      { line1: 'xlsx', line2: 'proveedores_v14' },
      { line1: 'email', line2: 'asunto: "urgente"' },
      { line1: 'pdf', line2: 'contrato_2024' },
      { line1: 'erp', line2: 'sin sincronizar' },
      { line1: 'chat', line2: 'whatsapp prov.' },
      { line1: '?', line2: 'sin trazabilidad' },
    ],
    points: [
      {
        title: 'Cero visibilidad sobre tus proveedores',
        body: 'No sabes quién cumple, quién incumple, ni quién representa un riesgo para tu cadena de suministro.',
      },
      {
        title: 'Órdenes de compra sin control',
        body: 'Cada OC vive en un correo distinto. No hay estado claro, ni alertas, ni historial auditable.',
      },
      {
        title: 'Contratos y pagos desalineados',
        body: 'Finanzas aprueba facturas que Compras no pudo validar. Los términos quedan en un PDF olvidado.',
      },
      {
        title: 'Riesgos que aparecen tarde',
        body: 'Te enteras de que un proveedor crítico tiene problemas cuando ya detuvo tu línea de producción.',
      },
    ],
  },
  faq: {
    tag: '06 · Preguntas',
    h2: 'Lo que equipos de compras',
    h2em: 'suelen preguntarnos.',
    items: [
      {
        q: '¿Cuánto tarda la implementación?',
        a: 'Entre 2 y 4 semanas para Business, y hasta 8 semanas para Enterprise con múltiples razones sociales. Incluye migración de datos, configuración de flujos de aprobación y capacitación del equipo.',
      },
      {
        q: '¿Se integra con mi ERP actual?',
        a: 'Sí. Tenemos conectores nativos con los ERPs más usados en LATAM industrial (SAP, Oracle, Dynamics, Odoo, Softland, Siesa). Para sistemas propietarios trabajamos vía API REST o archivos planos.',
      },
      {
        q: '¿Qué pasa con la información sensible de mis proveedores?',
        a: 'Cumplimos con ISO 27001 y estándares locales de protección de datos. Tus datos viven en instancia dedicada con cifrado en reposo y en tránsito, y puedes activar residencia regional en México, Colombia, Perú o Chile.',
      },
      {
        q: '¿Necesito que mis proveedores también usen INXORA?',
        a: 'Tus proveedores acceden a un portal gratuito donde completan su perfil, suben documentos y responden a tus evaluaciones. No les cobramos nada, y pueden usarlo con múltiples compradores.',
      },
      {
        q: '¿Manejan operaciones en varias monedas y países?',
        a: 'Sí, trabajamos con múltiples monedas, regímenes tributarios de LATAM (RUC, RFC, NIT, RUT) y soportamos operaciones multi-entidad desde el plan Business en adelante.',
      },
      {
        q: '¿Qué tipo de soporte ofrecen?',
        a: 'Todos los planes incluyen soporte en español. Starter: email (SLA 24h). Growth: email + chat (SLA 8h). Enterprise: Customer Success dedicado, soporte 24/7 y SLA 99.9% contractual.',
      },
    ],
  },
  pricing: {
    tag: '05 · Precios',
    h2: 'Planes pensados para cada',
    h2em: 'tamaño de operación.',
    sub: 'Tres niveles que escalan con tu equipo. Cobramos un fee mensual + una pequeña comisión por compra gestionada a través de INXORA.',
    perMonth: '/ mes',
    popular: 'Más popular',
    commission: 'Comisión:',
    sliderRegion: 'Planes de precios',
    sliderRole: 'carrusel',
    sliderPrev: 'Plan anterior',
    sliderNext: 'Plan siguiente',
    sliderDot: 'Ir al plan',
    plans: [
      {
        id: 'starter',
        codeLabel: 'Plan 1 · Starter',
        name: 'Starter',
        priceLine: 'USD 199',
        sub: 'Para empresas pequeñas / contratistas',
        features: [
          'hasta 5 usuarios',
          'gestión de proveedores (básico)',
          'registro de compras',
          'comparador simple',
          'sourcing asistido (manual INXORA)',
          'dashboard básico',
        ],
        commission: '10% – 15% por compra gestionada',
        cta: 'Solicitar demo',
      },
      {
        id: 'growth',
        codeLabel: 'Plan 2 · Growth',
        name: 'Growth',
        priceLine: 'USD 399 – 599',
        sub: 'Tu plan core (target principal)',
        features: [
          'hasta 15 usuarios',
          'base de proveedores + scoring',
          'historial de precios',
          'comparador inteligente',
          'sourcing automático (IA + red INXORA)',
          'dashboard avanzado',
          'KPIs de compras',
          'alertas de ahorro',
        ],
        commission: '8% – 12%',
        cta: 'Solicitar demo',
      },
      {
        id: 'enterprise',
        codeLabel: 'Plan 3 · Enterprise',
        name: 'Enterprise',
        priceLine: 'USD 800 – 1,500+',
        sub: 'Para empresas como Colsubsidio',
        features: [
          'usuarios ilimitados',
          'multi-área / multi-sede',
          'workflows de aprobación',
          'integración con ERP',
          'analítica avanzada',
          'benchmarking de mercado',
          'account manager dedicado',
        ],
        commission: '5% – 10% (negociable)',
        cta: 'Hablar con ventas',
      },
    ],
  },
  cta: {
    badge: 'Demo guiada · 30 minutos',
    h2Line1: 'Deja de operar con Excel.',
    h2Line2Lead: 'Empieza a operar con ',
    h2Line2Brand: 'INXORA',
    h2Line2Suffix: '.',
    p: 'Agenda una demo con nuestro equipo. Te mostramos la plataforma con datos de tu industria y te damos un plan de implementación concreto.',
    cta1: 'Solicitar demo',
  },
  whatsapp: {
    demo: 'Hola INXORA, me interesa solicitar una demo de la plataforma para gestión de proveedores industriales.',
    expert: 'Hola INXORA, quiero hablar con un experto sobre INXORA para mi equipo de compras.',
    sales: 'Hola INXORA, representamos a una organización grande y queremos hablar con ventas / plan Enterprise.',
  },
  footer: {
    blurb: 'Tu socio estratégico en suministros industriales y equipos de seguridad.',
    phone: '+51 913 087 207',
    email: 'contacto@inxora.com',
    address: 'Av. Óscar R. Benavides 3046, Lima 15081, Perú',
    mapIframeTitle: 'Ubicación de INXORA en Google Maps',
    openInMaps: 'Abrir en Google Maps',
    colEmpresa: 'Empresa',
    colCategorias: 'Categorías',
    colEnlaces: 'Enlaces útiles',
    empresa: ['Nosotros', 'Contacto', 'Cómo funciona', 'Cotizaciones'],
    categorias: ['Catálogo', 'Suministros', 'Seguridad', 'Herramientas'],
    enlaces: [
      'Aviso legal',
      'Política de privacidad',
      'Política de cookies',
      'Términos y condiciones',
      'Envíos',
      'Devoluciones',
    ],
    libroAlt: 'Libro de reclamaciones',
    rights: 'Todos los derechos reservados.',
    developedBy: 'Desarrollado por',
  },
};

const en: Copy = {
  app: {
    skip: 'Skip to content',
    backToHome: '← Back to home',
    openComplaintsBookForm: 'Open the form on inxora.com',
    langShortEs: 'ES',
    langShortEn: 'EN',
    langShortPt: 'PT',
    langAria: 'Choose language',
  },
  doc: {
    title: 'INXORA — Centralize your industrial suppliers',
    description:
      'INXORA is an SRM platform for industrial procurement. It unifies registration, assessment, purchase orders, contracts, payments, and risk for every vendor—full visibility and end-to-end traceability for your team.',
  },
  nav: {
    product: 'Product',
    platform: 'Platform',
    how: 'How it works',
    results: 'Results',
    pricing: 'Pricing',
    login: 'Log in',
    cta: 'Book a demo',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    ariaLabelNav: 'Main navigation',
  },
  hero: {
    h1Line1: 'Total control of your industrial suppliers',
    h1Em: 'No spreadsheets. No hidden risks.',
    sub: 'INXORA is an SRM for industrial procurement teams. Centralize assessments, contracts, and payments in one place—and restore end-to-end traceability across your supply chain.',
    ctaHow: 'How it works',
    ctaDemo: 'Get a quick demo',
    play: '60-second product tour',
    socialProof: 'Trusted by operations teams, embraced by industry leaders across Latin America',
  },
  metrics: {
    tag: 'Results with INXORA',
    titleLead: 'A data-driven platform ',
    titleAccent: 'built to speed up',
    titleSuffix: ' industrial procurement',
    sub: 'All in one place: shorter cycles, more vetted suppliers, full traceability, and go-lives in weeks—not quarters.',
    trust: ['Metalcorp', 'Industrias B', 'Valtec', 'Nordika', 'Promind'],
    cards: [
      { stat: '−42%', label: 'PO cycle time', desc: 'From internal request to approved order to the vendor.' },
      { stat: '+3.2x', label: 'Vendors evaluated', desc: 'Broader coverage without adding headcount.' },
      { stat: '100%', label: 'Auditable traceability', desc: 'Every step with ownership and timestamps.' },
      { stat: '30d', label: 'Typical go-live', desc: 'Onboarding, data migration, and training included.' },
    ],
  },
  steps: {
    tag: 'How INXORA works',
    titleAccent: 'Three steps',
    titleRest: ' to full control of your suppliers',
    sub: 'From data onboarding to end-to-end traceability—with dedicated Customer Success. Most clients go live in under 30 days.',
    list: [
      {
        label: 'Step 1',
        title: 'Connect sources and onboard vendors',
        body: 'Load lists from Excel or ERP, connect via API, or use assisted import. We deduplicate, normalize, and keep one trusted vendor base.',
      },
      {
        label: 'Step 2',
        title: 'Turn on assessments and purchase rules',
        body: 'Set up scoring, risk, and approval flows. Vendors complete their digital profile; your team keeps full governance and an audit trail.',
      },
      {
        label: 'Step 3',
        title: 'Run, pay, and monitor in one place',
        body: 'Issue POs, version contracts, execute payments, and track savings. Executive reporting, risk alerts, and SRM to grow your best partners.',
      },
    ],
  },
  platform: {
    tag: 'Platform',
    titleLead: 'Capabilities that set ',
    titleAccent: 'INXORA',
    titleSuffix: ' apart',
    sub: 'Beyond a vendor database: business rules, integrations, analytics, and end-to-end traceability with the security and governance industrial B2B needs.',
    ctaPrimary: 'Talk to an expert',
    visual: {
      rucLine: 'TIN / vendor',
      poEvents7d: 'PO events (7d)',
      erp: 'ERP',
      inxora: 'INXORA',
      riskRules: 'Risk · rules',
    },
    items: [
      { title: 'Onboarding & assessment', body: 'KYC, documents, certifications, and scores in one flow—no more spreadsheet chaos.' },
      { title: 'Purchase orders', body: 'Issue, approve, and connect to your ERP with full version history for every PO.' },
      { title: 'Active contracts', body: 'Milestones, terms, and SLAs in one place, with renewals and alerts covered.' },
      { title: 'Payments & matching', body: 'Invoice-to-PO matching, payment cycles, and bank reconciliation without the glue work.' },
      { title: 'Risk & compliance', body: 'Signals, alerts, and an audit trail ready for your risk and control teams.' },
      { title: 'Supplier account hub (SRM)', body: 'Contacts, activities, and pipeline—each vendor in one dedicated workspace.' },
    ],
  },
  problem: {
    tag: '01 · The problem',
    h2Line1: 'Your procurement team is flying blind.',
    h2Em: 'And that has a real cost.',
    p: 'Spreadsheets everywhere, documents stuck in inboxes, vendors with no formal evaluation. When an order stalls, no one can pinpoint why.',
    visualCaption: 'Before INXORA — scattered data',
    tiles: [
      { line1: 'xlsx', line2: 'suppliers_v14' },
      { line1: 'email', line2: 'subject: "urgent"' },
      { line1: 'pdf', line2: 'contract_2024' },
      { line1: 'erp', line2: 'out of sync' },
      { line1: 'chat', line2: 'wa vendor' },
      { line1: '?', line2: 'no traceability' },
    ],
    points: [
      {
        title: 'No visibility on your suppliers',
        body: 'You cannot tell who delivers, who fails, and who is a true risk to your supply chain.',
      },
      {
        title: 'POs with no real control',
        body: 'Every purchase order lives in a different email thread. No clear status, alerts, or auditable history.',
      },
      {
        title: 'Contracts and payments misaligned',
        body: 'Finance approves invoices Procurement never validated. Terms are buried in a PDF nobody revisits.',
      },
      {
        title: 'Risks you discover too late',
        body: 'You only learn a critical vendor is in trouble when production has already stopped.',
      },
    ],
  },
  faq: {
    tag: '06 · Questions',
    h2: 'What procurement teams',
    h2em: 'usually ask us.',
    items: [
      {
        q: 'How long does implementation take?',
        a: 'About 2–4 weeks for Business, and up to 8 weeks for Enterprise with multiple legal entities. It includes data migration, approval flow setup, and team training.',
      },
      {
        q: 'Does it connect to our existing ERP?',
        a: 'Yes. We have native connectors for the most used industrial ERPs in Latin America (SAP, Oracle, Dynamics, Odoo, Softland, Siesa). For custom systems we use REST APIs or flat files.',
      },
      {
        q: 'What about sensitive information from our vendors?',
        a: 'We follow ISO 27001 and local data protection standards. Your data lives on a dedicated instance, encrypted at rest and in transit, and you can enable regional residency in Mexico, Colombia, Peru, or Chile.',
      },
      {
        q: 'Do our vendors have to use INXORA too?',
        a: 'Vendors get a free portal to complete their profile, upload documents, and respond to assessments. We do not charge them, and they can work with multiple buyers.',
      },
      {
        q: 'Do you support multiple currencies and countries?',
        a: 'Yes. We work with several currencies, LATAM tax ID formats (RUC, RFC, NIT, RUT), and multi-entity operations from the Business plan onward.',
      },
      {
        q: 'What support do you offer?',
        a: 'All plans include support in English and Spanish. Starter: email (24h SLA). Growth: email + chat (8h SLA). Enterprise: dedicated Customer Success, 24/7 support, and 99.9% contractual SLA.',
      },
    ],
  },
  pricing: {
    tag: '05 · Pricing',
    h2: 'Plans built for every',
    h2em: 'scale of operation.',
    sub: 'Three levels that grow with your team. We charge a monthly fee plus a small commission on purchases managed through INXORA.',
    perMonth: '/ month',
    popular: 'Most popular',
    commission: 'Commission:',
    sliderRegion: 'Pricing plans',
    sliderRole: 'carousel',
    sliderPrev: 'Previous plan',
    sliderNext: 'Next plan',
    sliderDot: 'Go to plan',
    plans: [
      {
        id: 'starter',
        codeLabel: 'Plan 1 · Starter',
        name: 'Starter',
        priceLine: 'USD 199',
        sub: 'For small companies / contractors',
        features: [
          'up to 5 users',
          'basic vendor management',
          'procurement log',
          'simple comparison',
          'assisted sourcing (INXORA manual layer)',
          'basic dashboard',
        ],
        commission: '10% – 15% per managed purchase',
        cta: 'Request a demo',
      },
      {
        id: 'growth',
        codeLabel: 'Plan 2 · Growth',
        name: 'Growth',
        priceLine: 'USD 399 – 599',
        sub: 'Your core plan (main target segment)',
        features: [
          'up to 15 users',
          'vendor base + scoring',
          'price history',
          'smart comparison',
          'automated sourcing (AI + INXORA network)',
          'advanced dashboard',
          'procurement KPIs',
          'savings alerts',
        ],
        commission: '8% – 12%',
        cta: 'Request a demo',
      },
      {
        id: 'enterprise',
        codeLabel: 'Plan 3 · Enterprise',
        name: 'Enterprise',
        priceLine: 'USD 800 – 1,500+',
        sub: 'For large enterprises like Colsubsidio',
        features: [
          'unlimited users',
          'multi-area / multi-site',
          'approval workflows',
          'ERP integration',
          'advanced analytics',
          'market benchmarking',
          'dedicated account manager',
        ],
        commission: '5% – 10% (negotiable)',
        cta: 'Talk to sales',
      },
    ],
  },
  cta: {
    badge: 'Guided demo · 30 minutes',
    h2Line1: 'Stop working from spreadsheets.',
    h2Line2Lead: 'Start running on ',
    h2Line2Brand: 'INXORA',
    h2Line2Suffix: '.',
    p: 'Book a demo with our team. We show the platform with data from your industry and a concrete implementation plan.',
    cta1: 'Request a demo',
  },
  whatsapp: {
    demo: 'Hi INXORA, I would like to book a demo of your industrial vendor management platform.',
    expert: 'Hi INXORA, I would like to speak with an expert about INXORA for our procurement team.',
    sales: 'Hi INXORA, we are a larger organization and would like to speak with sales about Enterprise.',
  },
  footer: {
    blurb: 'Your strategic partner in industrial supplies and safety equipment.',
    phone: '+51 913 087 207',
    email: 'contacto@inxora.com',
    address: 'Av. Óscar R. Benavides 3046, Lima 15081, Peru',
    mapIframeTitle: 'INXORA location on Google Maps',
    openInMaps: 'Open in Google Maps',
    colEmpresa: 'Company',
    colCategorias: 'Categories',
    colEnlaces: 'Useful links',
    empresa: ['About us', 'Contact', 'How it works', 'Quotes'],
    categorias: ['Catalog', 'Supplies', 'Safety', 'Tools'],
    enlaces: [
      'Legal notice',
      'Privacy policy',
      'Cookie policy',
      'Terms and conditions',
      'Shipping',
      'Returns',
    ],
    libroAlt: 'Complaints book',
    rights: 'All rights reserved.',
    developedBy: 'Developed by',
  },
};

const pt: Copy = {
  app: {
    skip: 'Pular para o conteúdo',
    backToHome: '← Voltar ao início',
    openComplaintsBookForm: 'Abrir o formulário em inxora.com',
    langShortEs: 'ES',
    langShortEn: 'EN',
    langShortPt: 'PT',
    langAria: 'Selecionar idioma',
  },
  doc: {
    title: 'INXORA — Centralize seus fornecedores industriais',
    description:
      'A INXORA é uma plataforma SRM (gestão de relacionamento com fornecedores) para compras industriais. Unifica cadastro, avaliação, ordens de compra, contratos, pagamentos e risco por fornecedor, com visibilidade e rastreabilidade de ponta a ponta.',
  },
  nav: {
    product: 'Produto',
    platform: 'Plataforma',
    how: 'Como funciona',
    results: 'Resultados',
    pricing: 'Preços',
    login: 'Entrar',
    cta: 'Agendar demo',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    ariaLabelNav: 'Navegação principal',
  },
  hero: {
    h1Line1: 'Controle total dos seus fornecedores',
    h1Em: 'Sem planilhas, sem riscos invisíveis.',
    sub: 'A INXORA é um SRM (gestão de relacionamento com fornecedores) para equipes de compras industriais. Centralize avaliações, contratos e pagamentos em um só painel. Recupere a rastreabilidade da cadeia de suprimentos hoje.',
    ctaHow: 'Como fazemos',
    ctaDemo: 'Solicite uma demo',
    play: 'Ver o produto em 60 s',
    socialProof: 'Adotada por equipes de Operações e por líderes industriais em toda a América Latina',
  },
  metrics: {
    tag: 'Com a INXORA, resultados concretos',
    titleLead: 'Uma plataforma orientada a dados ',
    titleAccent: 'para acelerar',
    titleSuffix: ' a compra industrial',
    sub: 'Tudo em um só painel: ciclos menores, mais fornecedores avaliados, rastreabilidade total e go-live em semanas, não em trimestres.',
    trust: ['Metalcorp', 'Industrias B', 'Valtec', 'Nordika', 'Promind'],
    cards: [
      { stat: '−42%', label: 'Ciclo da OC', desc: 'Do pedido interno à ordem aprovada para o fornecedor.' },
      { stat: '+3.2x', label: 'Fornecedores avaliados', desc: 'Maior cobertura de avaliação com o mesmo time.' },
      { stat: '100%', label: 'Rastreabilidade auditável', desc: 'Cada etapa com responsabilidade e registro de tempo.' },
      { stat: '30d', label: 'Go-live médio', desc: 'Onboarding, dados e treinamento inclusos.' },
    ],
  },
  steps: {
    tag: 'Como a INXORA funciona',
    titleAccent: 'Três passos',
    titleRest: ' para o controle dos fornecedores',
    sub: 'Da entrada de dados à rastreabilidade completa, com Customer Success dedicado. A maioria dos clientes entra em produção em menos de 30 dias.',
    list: [
      {
        label: 'Passo 1',
        title: 'Conecte fontes e importe fornecedores',
        body: 'Carregue listas de Excel ou ERP, conecte via API ou importe com apoio. Deduplicamos, normalizamos e mantemos uma base única.',
      },
      {
        label: 'Passo 2',
        title: 'Ative avaliação e regras de compra',
        body: 'Configure score, risco e fluxos de aprovação. O fornecedor preenche o perfil; sua equipe mantém governança e auditoria de cada evento.',
      },
      {
        label: 'Passo 3',
        title: 'Opere, pague e monitore em um fluxo',
        body: 'Emita OCs, versione contratos, pague e meça economia. Relatórios, alertas e SRM: gestão de relacionamento com os melhores fornecedores.',
      },
    ],
  },
  platform: {
    tag: 'Plataforma',
    titleLead: 'Capacidades que colocam a ',
    titleAccent: 'INXORA',
    titleSuffix: ' em outro patamar',
    sub: 'Além de um repositório de fornecedores: regras, integrações, análise e rastreabilidade com a segurança e governança que o B2B industrial exige.',
    ctaPrimary: 'Falar com um especialista',
    visual: {
      rucLine: 'RUC / fornecedor',
      poEvents7d: 'Eventos de OC (7d)',
      erp: 'ERP',
      inxora: 'INXORA',
      riskRules: 'Risco · regras',
    },
    items: [
      { title: 'Cadastro e avaliação', body: 'KYC, documentos, certificações e score no mesmo fluxo, sem arquivos soltos.' },
      { title: 'Ordens de compra', body: 'Emissão, aprovação e ligação ao ERP com histórico e versionamento de cada OC.' },
      { title: 'Contratos ativos', body: 'Prazos, cláusulas, SLAs e renegociação em um só lugar, com alertas.' },
      { title: 'Pagos e conciliação', body: 'Nota vs. OC, fluxos de pagamento e conciliação bancária sem fricção.' },
      { title: 'Risco e compliance', body: 'Indicadores, alertas e rastros para auditoria e áreas de controle.' },
      { title: 'Conta fornecedor (SRM)', body: 'Relacionamento, atividades e funil: cada fornecedor com seu espaço dedicado.' },
    ],
  },
  problem: {
    tag: '01 · O problema',
    h2Line1: 'Sua equipe de compras opera no escuro.',
    h2Em: 'E isso tem um custo.',
    p: 'Planilhas espalhadas, anexos em e-mails, fornecedores sem avaliação formal. Quando um pedido trava, ninguém sabe o porquê.',
    visualCaption: 'Antes da INXORA — dados fragmentados',
    tiles: [
      { line1: 'xlsx', line2: 'fornecedores_v14' },
      { line1: 'e-mail', line2: 'assunto: "urgente"' },
      { line1: 'pdf', line2: 'contrato_2024' },
      { line1: 'erp', line2: 'sem sync' },
      { line1: 'chat', line2: 'zap fornec.' },
      { line1: '?', line2: 'sem rastreab.' },
    ],
    points: [
      {
        title: 'Zero visibilidade dos fornecedores',
        body: 'Não fica claro quem cumpre, quem fura prazo e quem representa risco para a cadeia de suprimentos.',
      },
      {
        title: 'Ordens de compra fora de controle',
        body: 'Cada OC fica em um fio de e-mail diferente. Não há status claro, alertas ou histórico auditável.',
      },
      {
        title: 'Contratos e pagamentos desalinhados',
        body: 'O Financeiro aprova notas que Compras não validou. Termos ficam presos em um PDF esquecido.',
      },
      {
        title: 'Riscos que chegam tarde',
        body: 'Você descobre que um fornecedor crítico tem problema quando a linha de produção já parou.',
      },
    ],
  },
  faq: {
    tag: '06 · Perguntas',
    h2: 'O que equipes de compras',
    h2em: 'costumam nos perguntar.',
    items: [
      {
        q: 'Quanto tempo leva a implementação?',
        a: 'Cerca de 2 a 4 semanas no Business, e até 8 semanas no Enterprise com diversas empresas do grupo. Inclui migração de dados, aprovações e treinamento do time.',
      },
      {
        q: 'Integra com o ERP que já usamos?',
        a: 'Sim. Temos conectores com os ERPs industriais mais usados na América Latina (SAP, Oracle, Dynamics, Odoo, Softland, Siesa). Para sistemas legados, usamos API REST ou arquivos.',
      },
      {
        q: 'E a informação sensível dos fornecedores?',
        a: 'Seguimos a ISO 27001 e a legislação local. Os dados ficam em instância dedicada, cifrados em repouso e em trânsito, com opção de residência regional no México, Colômbia, Peru ou Chile.',
      },
      {
        q: 'Os fornecedores precisam usar a INXORA também?',
        a: 'Eles acessam um portal gratuito para preencher perfil, anexar documentos e responder avaliações. Não cobramos deles e o mesmo fornecedor pode atender a vários compradores.',
      },
      {
        q: 'Dão suporte a moedas e países diferentes?',
        a: 'Sim. Trabalhamos com múltiplas moedas, regimes fiscais da região (RUC, RFC, NIT, RUT) e operação multi-entidade a partir do plano Business.',
      },
      {
        q: 'Que tipo de suporte vocês oferecem?',
        a: 'Todos os planos têm suporte em português. Starter: e-mail (SLA 24h). Growth: e-mail + chat (SLA 8h). Enterprise: Customer Success dedicado, 24/7 e SLA 99,9% contratual.',
      },
    ],
  },
  pricing: {
    tag: '05 · Preços',
    h2: 'Planos para cada',
    h2em: 'porte de operação.',
    sub: 'Três níveis que crescem com o time. Há uma mensalidade e uma comissão pequena sobre as compras geridas pela INXORA.',
    perMonth: '/ mês',
    popular: 'Mais popular',
    commission: 'Comissão:',
    sliderRegion: 'Planos e preços',
    sliderRole: 'carrossel',
    sliderPrev: 'Plano anterior',
    sliderNext: 'Próximo plano',
    sliderDot: 'Ir para o plano',
    plans: [
      {
        id: 'starter',
        codeLabel: 'Plano 1 · Starter',
        name: 'Starter',
        priceLine: 'USD 199',
        sub: 'Para PMEs e empreiteiros',
        features: [
          'até 5 usuários',
          'gestão de fornecedores (básica)',
          'registro de compras',
          'comparador simples',
          'sourcing assistido (camada manual INXORA)',
          'dashboard básico',
        ],
        commission: '10% – 15% por compra gerida',
        cta: 'Solicitar demo',
      },
      {
        id: 'growth',
        codeLabel: 'Plano 2 · Growth',
        name: 'Growth',
        priceLine: 'USD 399 – 599',
        sub: 'Seu plano core (foco principal)',
        features: [
          'até 15 usuários',
          'base de fornecedores + score',
          'histórico de preços',
          'comparador inteligente',
          'sourcing automático (IA + rede INXORA)',
          'dashboard avançado',
          'KPIs de compras',
          'alertas de economia',
        ],
        commission: '8% – 12%',
        cta: 'Solicitar demo',
      },
      {
        id: 'enterprise',
        codeLabel: 'Plano 3 · Enterprise',
        name: 'Enterprise',
        priceLine: 'USD 800 – 1.500+',
        sub: 'Para empresas como a Colsubsidio',
        features: [
          'usuários ilimitados',
          'multiárea / multisede',
          'fluxos de aprovação',
          'integração com ERP',
          'análise avançada',
          'benchmarking de mercado',
          'account manager dedicado',
        ],
        commission: '5% – 10% (negociável)',
        cta: 'Falar com vendas',
      },
    ],
  },
  cta: {
    badge: 'Demo guiada · 30 minutos',
    h2Line1: 'Pare de viver de planilha.',
    h2Line2Lead: 'Comece a operar com a ',
    h2Line2Brand: 'INXORA',
    h2Line2Suffix: '.',
    p: 'Agende uma demo. Mostramos a plataforma com o contexto do seu setor e um plano de implementação objetivo.',
    cta1: 'Solicitar demo',
  },
  whatsapp: {
    demo: 'Olá INXORA, gostaria de solicitar uma demo da plataforma de gestão de fornecedores industriais.',
    expert: 'Olá INXORA, quero falar com um especialista sobre a INXORA para nossa equipe de compras.',
    sales: 'Olá INXORA, somos uma organização maior e queremos falar com vendas / plano Enterprise.',
  },
  footer: {
    blurb: 'Seu parceiro estratégico em fornecimentos industriais e equipamentos de segurança.',
    phone: '+51 913 087 207',
    email: 'contacto@inxora.com',
    address: 'Av. Óscar R. Benavides 3046, Lima 15081, Peru',
    mapIframeTitle: 'Localização da INXORA no Google Maps',
    openInMaps: 'Abrir no Google Maps',
    colEmpresa: 'Empresa',
    colCategorias: 'Categorias',
    colEnlaces: 'Links úteis',
    empresa: ['Sobre nós', 'Contato', 'Como funciona', 'Cotações'],
    categorias: ['Catálogo', 'Suministros', 'Segurança', 'Ferramentas'],
    enlaces: [
      'Aviso legal',
      'Política de privacidade',
      'Política de cookies',
      'Termos e condições',
      'Envios',
      'Devoluções',
    ],
    libroAlt: 'Livro de reclamações',
    rights: 'Todos os direitos reservados.',
    developedBy: 'Desenvolvido por',
  },
};

export const saasByLang: Record<SaasLang, Copy> = { es, en, pt };

export function getCopy(lang: SaasLang): Copy {
  return saasByLang[lang];
}
