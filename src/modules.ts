import { Faq, Module, ModuleSlug } from './types';

// Contenido de cada servicio. Precios: doc "Precios y paquetes de StonyDev" (28/12/2026),
// en pesos uruguayos y sin IVA. Lo que no tiene precio fijado se cotiza a medida.
export const MODULES: Module[] = [
  {
    slug: 'desarrollo-de-software',
    name: 'Desarrollo de software',
    line: 'Aplicaciones, sistemas de gestión y automatizaciones a medida.',
    priceHint: 'A medida',
    headline: 'Software a medida para el trabajo que hoy hacés a mano.',
    intro:
      'Aplicaciones web, paneles de gestión y automatizaciones pensadas para tu negocio: menos planillas, menos mensajes perdidos y los datos ordenados en un solo lugar.',
    includes: [
      'Aplicaciones web y paneles de gestión con usuarios y permisos',
      'Automatización de tareas repetitivas: avisos, reportes y carga de datos',
      'Integraciones con WhatsApp, Google, pagos y otros sistemas',
      'Bases de datos y APIs para conectar todo lo que ya usás',
      'Apps que se usan desde el celular sin instalar nada',
      'Código y accesos a tu nombre',
    ],
    pricingNote:
      'Cada sistema es distinto, así que lo cotizo a medida: primero charlamos por WhatsApp y después te paso un presupuesto cerrado, antes de empezar.',
    extraNote: 'Trabajo con React, Next.js, TypeScript, Node.js, Turso y Rust con WebAssembly.',
    work: [
      {
        name: 'Seguimiento de montaje de elevadores',
        kind: 'Proyecto propio',
        text: 'App para seguir el montaje y premontaje de dos elevadores de granos en obra. Hecha en Rust y WebAssembly.',
      },
      {
        name: 'Recepción de carga para silos',
        kind: 'Proyecto propio',
        text: 'Software para recibir la carga de un montaje de silos y controlar qué piezas faltan.',
      },
      {
        name: 'stony-hub',
        kind: 'Proyecto propio',
        text: 'Una API central que conecta mis servicios (fotos, voz, calendario) y lleva el registro de todas mis aplicaciones.',
      },
      {
        name: 'La oficina',
        kind: 'Proyecto propio',
        text: 'Una oficina en 3D que corre en el navegador, con una computadora Ubuntu adentro. Rust y WebAssembly.',
      },
      {
        name: 'Nilo',
        kind: 'Proyecto propio',
        text: 'Un asistente que flota en el escritorio de Windows.',
      },
      {
        name: 'Vidriera',
        kind: 'Proyecto propio',
        text: 'Un agente que busca productos, arma una tienda online y prepara los anuncios para redes.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto sale un sistema a medida?',
        a: 'Depende de qué tiene que hacer. Después de una charla corta te paso un precio cerrado y una fecha de entrega, así sabés el total antes de arrancar.',
      },
      {
        q: '¿El código queda a mi nombre?',
        a: 'Sí. El código, la base de datos y los accesos quedan a tu nombre.',
      },
      {
        q: '¿Se puede empezar con algo chico?',
        a: 'Sí, y es lo que recomiendo: arrancar por la tarea que más tiempo te come y sumar partes después.',
      },
    ],
    related: ['paginas-web', 'publicidad'],
    waMessage: '¡Hola Stony! Quiero consultarte por un desarrollo de software a medida.',
  },
  {
    slug: 'paginas-web',
    name: 'Páginas web',
    line: 'Landing, web institucional y webs para posadas, con hosting incluido.',
    priceHint: 'Desde $12.900',
    headline: 'Una web rápida que trae consultas, con hosting y dominio incluidos.',
    intro:
      'Diseño a medida, botón de WhatsApp en cada página y la web en línea con hosting y dominio. Pagás el armado una vez y una mensualidad chica que incluye cambios.',
    includes: [
      'Diseño a medida, pensado primero para el celular',
      'Botón de WhatsApp, formulario y mapa',
      'Hosting y dominio incluidos en la mensualidad',
      'Cambios chicos todos los meses: precios, fotos y textos',
      'Velocidad y SEO básico para aparecer en Google',
      'Píxel de Meta listo para medir tus anuncios',
    ],
    packages: [
      {
        name: 'Landing',
        setup: '$12.900',
        monthly: '$990',
        includes:
          'Una página con botón de WhatsApp, formulario, mapa, hosting, dominio y 1 cambio chico por mes.',
      },
      {
        name: 'Home page',
        setup: '$24.900',
        monthly: '$1.490',
        includes: 'Hasta 5 secciones o páginas, todo lo de la Landing y 2 cambios chicos por mes.',
      },
      {
        name: 'Web para posadas y cabañas',
        setup: '$19.900',
        monthly: '$1.990',
        includes:
          'Tus cabañas con fotos, consulta por WhatsApp con precio estimado, panel de consultas, hosting, dominio y hasta 2 cambios chicos por mes.',
        condition:
          'Las dos primeras posadas pagan $9.900 de armado, a cambio de ser caso de muestra.',
        soon: true,
      },
    ],
    pricingNote:
      'Precios en pesos uruguayos, sin IVA. La mensualidad se cobra desde el mes en que se publica la web.',
    work: [
      {
        name: 'Posada Río Manso',
        kind: 'Demo · posada inventada',
        text: 'Web de ejemplo para una posada, pensada para que el huésped consulte rápido.',
      },
      {
        name: 'Chacra La Calandria',
        kind: 'Demo · chacra inventada',
        text: 'Web de ejemplo para una chacra, con animaciones y video de portada.',
      },
      {
        name: 'Posada Arena Fina',
        kind: 'Demo · posada inventada',
        text: 'Web de ejemplo para una posada de playa, con animaciones y video de portada.',
      },
      {
        name: 'Cabañas Monte Nativo',
        kind: 'Demo · cabañas inventadas',
        text: 'Web de ejemplo para un complejo de cabañas, con animaciones y video de portada.',
      },
    ],
    faqs: [
      {
        q: '¿Qué cubre la mensualidad?',
        a: 'El hosting, el dominio y los cambios chicos de cada mes (precios, fotos, textos de temporada).',
      },
      {
        q: '¿Cuánto demora?',
        a: 'Una landing lleva una o dos semanas, y una web de varias secciones unas tres. En la propuesta te doy una fecha concreta.',
      },
      {
        q: '¿Qué necesito para empezar?',
        a: 'La idea de tu negocio. Si tenés logo, fotos o textos, mejor; si no, los resolvemos en el camino.',
      },
    ],
    related: ['branding', 'publicidad'],
    waMessage: '¡Hola Stony! Quiero consultarte por una página web.',
  },
  {
    slug: 'branding',
    name: 'Branding',
    line: 'Logo, colores, tipografías y un manual simple para usarlos bien.',
    priceHint: 'A medida',
    headline: 'Una marca que se reconoce de un vistazo y se usa igual en todos lados.',
    intro:
      'Armo la identidad de tu negocio y te la dejo lista para usar en la web, las redes, los impresos y la ropa de trabajo, sin depender de nadie.',
    includes: [
      'Logo con sus versiones: horizontal, vertical e ícono',
      'Paleta de colores y tipografías',
      'Manual de marca simple, con ejemplos de uso',
      'Plantillas para publicaciones e historias',
      'Aplicaciones: tarjetas, cartelería y ropa de trabajo',
      'Archivos finales en todos los formatos',
    ],
    pricingNote:
      'Lo cotizo a medida según si partimos de cero o de una marca que ya tenés. Charlamos por WhatsApp y te paso el precio antes de empezar.',
    faqs: [
      {
        q: '¿Ya tengo logo, me sirve igual?',
        a: 'Sí. Muchas veces alcanza con ordenar lo que hay: definir colores, tipografías y cómo usarlo.',
      },
      {
        q: '¿En qué formatos me lo entregás?',
        a: 'En vectores para imprimir, en PNG y SVG para la web y en plantillas listas para redes.',
      },
    ],
    related: ['redes-sociales', 'paginas-web'],
    waMessage: '¡Hola Stony! Quiero consultarte por branding para mi negocio.',
  },
  {
    slug: 'redes-sociales',
    name: 'Marketing en redes',
    line: 'Publicaciones con diseño para Instagram y Facebook, todos los meses.',
    priceHint: 'Desde $5.900/mes',
    headline: 'Publicaciones con criterio, todos los meses, sin que tengas que pensarlas.',
    intro:
      'Te armo el calendario del mes, diseño las publicaciones con el formato justo para cada red y las publico. Vos aprobás antes y recibís un informe simple al final del mes.',
    includes: [
      'Calendario mensual que aprobás antes de publicar',
      'Diseño de imágenes y carruseles con tu marca',
      'Textos escritos para tu público',
      'Publicación en Instagram y Facebook',
      'Informe mensual simple',
    ],
    packages: [
      {
        name: 'Presencia',
        monthly: '$5.900',
        includes:
          '8 publicaciones de imagen o carrusel, calendario mensual que aprobás vos e informe mensual simple.',
        condition: 'Mínimo 3 meses.',
      },
      {
        name: 'Crecimiento',
        monthly: '$9.900',
        includes: '12 publicaciones, 2 reels y la gestión de 1 campaña de anuncios en Meta.',
        condition: 'Mínimo 3 meses.',
        soon: true,
      },
    ],
    pricingNote:
      'Precios en pesos uruguayos, sin IVA. La inversión en anuncios no está incluida: la pagás directo a Meta.',
    extraNote:
      'Busco un primer cliente para un piloto de 2 meses a $3.900 por mes, a cambio de mostrar el trabajo como caso.',
    work: [
      {
        name: 'Hora azul',
        kind: 'Reel propio',
        text: 'Reel vertical para las redes de StonyDev, con textos animados y voz rioplatense.',
      },
    ],
    faqs: [
      {
        q: '¿Tengo que darte mi contraseña?',
        a: 'No. Se conecta tu cuenta con permisos de Meta, sin compartir contraseñas, y podés quitarlos cuando quieras.',
      },
      {
        q: '¿Puedo ver las publicaciones antes?',
        a: 'Sí. Todo el mes queda en un calendario que aprobás antes de que salga.',
      },
    ],
    related: ['publicidad', 'branding'],
    waMessage: '¡Hola Stony! Quiero consultarte por el manejo de mis redes.',
  },
  {
    slug: 'publicidad',
    name: 'Publicidad en Meta',
    line: 'Anuncios en Instagram y Facebook, con medición y ajustes semanales.',
    priceHint: 'Desde $4.900/mes',
    headline: 'Anuncios en Instagram y Facebook para llegar a quien te puede comprar.',
    intro:
      'Defino el público, preparo los anuncios, dejo la medición funcionando y ajusto cada semana según lo que pasa. Sabés en qué se gasta cada peso.',
    includes: [
      'Estrategia: a quién le hablamos y qué le ofrecemos',
      'Anuncios en imagen y video vertical',
      'Píxel de Meta y medición de consultas en tu web',
      'Públicos de gente que ya te conoce',
      'Revisión y ajustes cada semana',
      'Informe mensual claro, sin jerga',
    ],
    packages: [
      {
        name: 'Una campaña',
        monthly: '$4.900',
        includes:
          'Una campaña en Instagram y Facebook: anuncios en imagen o video vertical, píxel y medición, ajustes cada semana e informe mensual.',
        condition: 'Mínimo 3 meses. La inversión en anuncios va aparte.',
      },
    ],
    pricingNote:
      'Precios en pesos uruguayos, sin IVA. La inversión en anuncios no está incluida: la pagás vos directo a Meta, sin intermediarios. Con más de una campaña te paso un precio cerrado.',
    work: [
      {
        name: 'Hora azul',
        kind: 'Reel propio',
        text: 'Reel de StonyDev con textos en movimiento y voz rioplatense, del tipo que se usa para pautar.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto tengo que invertir en anuncios?',
        a: 'Se puede arrancar con poco y subir cuando veas resultados. Lo definimos juntos según tu negocio.',
      },
      {
        q: '¿Me garantizás ventas?',
        a: 'No, y desconfiá de quien lo haga. Lo que sí te aseguro es medición clara y ajustes cada semana.',
      },
    ],
    related: ['redes-sociales', 'paginas-web'],
    waMessage: '¡Hola Stony! Quiero consultarte por publicidad en Instagram y Facebook.',
  },
];

export function getModule(slug: ModuleSlug): Module {
  const found = MODULES.find((m) => m.slug === slug);
  if (!found) throw new Error(`Servicio desconocido: ${slug}`);
  return found;
}

export function isModuleSlug(value: string | undefined): value is ModuleSlug {
  return MODULES.some((m) => m.slug === value);
}

export const GENERAL_FAQS: Faq[] = [
  {
    q: '¿Con quién voy a hablar?',
    a: 'Conmigo. StonyDev es un estudio de una sola persona: el que te responde es el mismo que hace el trabajo.',
  },
  {
    q: '¿Los precios son en pesos?',
    a: 'Sí, en pesos uruguayos y sin IVA. Los paquetes con precio fijo están en cada servicio; lo demás lo cotizo a medida, siempre antes de empezar.',
  },
  {
    q: '¿Lo que hacés queda a mi nombre?',
    a: 'Sí. Dominio, código, cuentas y archivos quedan a tu nombre, con todos los accesos.',
  },
  {
    q: '¿Cómo empiezo?',
    a: 'Escribime por WhatsApp o completá el formulario de abajo. Te respondo en el día.',
  },
];
