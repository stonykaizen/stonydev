// Páginas por rubro (nicho). Cada rubro tiene una página corta y una por servicio,
// cada una con ruta propia para poder medirla por separado:
//   /<rubro>/            tarjetas para elegir (enlace de la bio)
//   /<rubro>/web/        web para ese rubro (página propia en WEB_PAGES de main.tsx)
//   /<rubro>/redes/      redes para ese rubro
//   /<rubro>/anuncios/   anuncios pagos en Meta para ese rubro
// El slug del rubro va sin guiones. Cada HTML lleva data-page="<rubro>" o
// "<rubro>-<servicio>" (por ejemplo "posadas-redes").
// Para sumar un rubro: agregar su entrada acá, sus index.html (registrados en
// vite.config.ts y public/sitemap.xml) y su página de web en WEB_PAGES de main.tsx.
// Los precios salen siempre de modules.ts.
import { Faq, ModuleSlug } from './types';

export type ServiceKey = 'redes' | 'anuncios';
export type NicheView = 'landing' | 'web' | ServiceKey;

export interface NicheCard {
  title: string;
  text: string;
  image: string;
}

export interface NicheService {
  // De qué servicio de modules.ts salen el "qué incluye" y los precios.
  module: ModuleSlug;
  card: NicheCard;
  headline: string;
  intro: string;
  pains: { title: string; text: string }[];
  topicsTitle: string;
  topics: string[];
  // Qué muestra el hero: una grilla de publicaciones o un anuncio de ejemplo.
  visual: 'grid' | 'ad';
  // Fotos de ejemplo (de las demos, marcadas como ejemplo).
  sampleImages: string[];
  steps: { title: string; text: string }[];
  faqs: Faq[];
  interests: string[];
  waMessage: string;
}

export interface Niche {
  slug: string;
  // Nombre corto para el píxel y los mensajes: "Posadas".
  name: string;
  // Cómo se nombra el rubro en un enlace: "Posadas y cabañas".
  label: string;
  audience: string;
  placeLabel: string;
  unitsLabel: string;
  landing: { headline: string; intro: string; waMessage: string };
  webCard: NicheCard;
  services: Record<ServiceKey, NicheService>;
}

export const NICHES: Record<string, Niche> = {
  posadas: {
    slug: 'posadas',
    name: 'Posadas',
    label: 'Posadas y cabañas',
    audience: 'Para posadas y cabañas de Uruguay',
    placeLabel: 'Nombre de la posada o las cabañas',
    unitsLabel: 'Cabañas o habitaciones',
    landing: {
      headline: 'Más huéspedes que te escriben directo a vos',
      intro:
        'Elegí por dónde querés empezar. En cada una te cuento qué hago, cómo lo hago y cuánto sale.',
      waMessage: '¡Hola Stony! Vi la página para posadas y quiero consultarte por mi lugar.',
    },
    webCard: {
      title: 'Web para tu posada',
      text: 'El huésped elige fechas, ve un precio estimado y te escribe por WhatsApp con todo ya cargado.',
      image: '/demos/arena-fina/img/portada.webp',
    },
    services: {
      redes: {
        module: 'redes-sociales',
        card: {
          title: 'Redes para tu posada',
          text: 'Armo el calendario del mes, diseño las publicaciones de Instagram y Facebook y las publico. Vos aprobás antes.',
          image: '/demos/la-calandria/img/portada.webp',
        },
        headline: 'Tus cabañas en Instagram todos los meses, sin que tengas que pensarlo',
        intro:
          'Te armo el calendario del mes, diseño las publicaciones con tus fotos y las publico en Instagram y Facebook. Vos aprobás antes y al final del mes te paso un informe simple.',
        pains: [
          {
            title: 'Entre huéspedes no queda tiempo',
            text: 'Recibir, limpiar, contestar. Publicar queda para cuando haya un rato, y ese rato no llega.',
          },
          {
            title: 'El perfil queda quieto meses',
            text: 'Quien te encuentra en Instagram ve el último posteo de hace tiempo y no sabe si seguís abierto.',
          },
          {
            title: 'Las fotos están, pero sueltas',
            text: 'Tenés lindas fotos en el celular, pero sin un orden ni un texto que invite a escribirte.',
          },
        ],
        topicsTitle: 'De qué se habla en tus redes',
        topics: [
          'Cada cabaña o habitación, con lo que incluye',
          'Lo que hay para hacer cerca',
          'Fechas especiales y temporada',
          'Cómo consultar y reservar',
        ],
        visual: 'grid',
        sampleImages: [
          '/demos/la-calandria/img/galeria-1.webp',
          '/demos/arena-fina/img/galeria-1.webp',
          '/demos/monte-nativo/img/galeria-1.webp',
          '/demos/la-calandria/img/molino.webp',
          '/demos/arena-fina/img/horizonte.webp',
          '/demos/monte-nativo/img/ceibo.webp',
        ],
        steps: [
          { title: 'Charlamos', text: 'Me contás cómo es tu lugar y a quién querés llegar.' },
          {
            title: 'Me pasás fotos y fechas',
            text: 'Fotos del lugar y las fechas que importan: temporada, feriados, eventos de la zona.',
          },
          {
            title: 'Aprobás el mes',
            text: 'Te paso el calendario con las publicaciones y los textos. Nada sale sin que lo veas.',
          },
          {
            title: 'Publico y te informo',
            text: 'Publico en Instagram y Facebook y a fin de mes te paso un informe simple.',
          },
        ],
        faqs: [
          {
            q: '¿Tengo que aprobar lo que se publica?',
            a: 'Sí. Antes de que empiece el mes te paso el calendario con las publicaciones y los textos. Nada sale sin que lo veas.',
          },
          {
            q: '¿Qué fotos se usan?',
            a: 'Las tuyas: cabañas, habitaciones, el lugar y los alrededores. Si te faltan buenas fotos, lo vemos juntos antes de arrancar.',
          },
          {
            q: '¿Contestás los mensajes y las consultas?',
            a: 'No. Las consultas que lleguen por Instagram o WhatsApp las seguís contestando vos, como hoy.',
          },
          {
            q: '¿Incluye anuncios pagos?',
            a: 'El plan Presencia no incluye anuncios. Los anuncios son otro servicio, y la inversión la pagás directo a Meta.',
          },
          {
            q: '¿Por cuánto tiempo es?',
            a: 'El mínimo es de 3 meses. Si sos el primer cliente, podés arrancar con un piloto de 2 meses a precio especial.',
          },
        ],
        interests: ['Plan Presencia', 'El piloto de 2 meses', 'No sé todavía'],
        waMessage:
          '¡Hola Stony! Vi la página de redes para posadas y quiero consultarte por mi lugar.',
      },
      anuncios: {
        module: 'publicidad',
        card: {
          title: 'Anuncios para tu posada',
          text: 'Anuncios en Instagram y Facebook para llegar a gente que busca escaparse, con medición y ajustes cada semana.',
          image: '/demos/monte-nativo/img/portada.webp',
        },
        headline: 'Anuncios que llevan huéspedes a tu WhatsApp',
        intro:
          'Defino a quién mostrarle tu posada, preparo los anuncios, dejo la medición funcionando y ajusto cada semana según lo que pasa. Sabés en qué se gasta cada peso.',
        pains: [
          {
            title: 'Publicás y lo ven siempre los mismos',
            text: 'Sin anuncios, tus posteos le llegan sobre todo a quien ya te sigue.',
          },
          {
            title: 'Promocionar desde el celular gasta sin rumbo',
            text: 'Es fácil apretar el botón, pero no sabés a quién le llegó ni si trajo consultas.',
          },
          {
            title: 'La temporada no espera',
            text: 'La gente se decide antes del fin de semana largo o del verano. Tu anuncio tiene que estar ahí antes.',
          },
        ],
        topicsTitle: 'Qué se anuncia',
        topics: [
          'Tus cabañas o habitaciones para fechas concretas',
          'Escapadas y fines de semana largos',
          'Temporada alta y temporada baja',
          'Gente que ya visitó tu perfil o tu web',
        ],
        visual: 'ad',
        sampleImages: ['/demos/monte-nativo/img/galeria-2.webp'],
        steps: [
          {
            title: 'Charlamos',
            text: 'Me contás qué querés llenar, para cuándo y cuánto querés invertir.',
          },
          {
            title: 'Armo los anuncios',
            text: 'Público, textos, imágenes y videos verticales, y la medición de las consultas.',
          },
          {
            title: 'Aprobás y salen',
            text: 'Ves los anuncios antes. La inversión la pagás vos directo a Meta.',
          },
          {
            title: 'Ajusto cada semana',
            text: 'Miro qué trae consultas, ajusto y a fin de mes te paso un informe claro.',
          },
        ],
        faqs: [
          {
            q: '¿Cuánto tengo que invertir en anuncios?',
            a: 'Se puede arrancar con poco y subir cuando veas resultados. Lo definimos juntos según tu lugar y la temporada.',
          },
          {
            q: '¿Me garantizás reservas?',
            a: 'No, y desconfiá de quien lo haga. Lo que sí te aseguro es medición clara y ajustes cada semana.',
          },
          {
            q: '¿La plata de los anuncios te la pago a vos?',
            a: 'No. La inversión en anuncios la pagás directo a Meta, sin intermediarios. A mí me pagás la gestión.',
          },
          {
            q: '¿Necesito web para hacer anuncios?',
            a: 'No es obligatorio: el anuncio puede llevar directo a tu WhatsApp. Con web propia se mide mejor qué trae consultas.',
          },
        ],
        interests: ['Anuncios para la temporada', 'Anuncios todo el año', 'No sé todavía'],
        waMessage:
          '¡Hola Stony! Vi la página de anuncios para posadas y quiero consultarte por mi lugar.',
      },
    },
  },
};

const VIEWS: NicheView[] = ['landing', 'web', 'redes', 'anuncios'];

export function parseNichePage(page?: string): { niche: Niche; view: NicheView } | null {
  if (!page) return null;
  const [slug, rest] = page.split('-');
  const view = (rest ?? 'landing') as NicheView;
  const niche = NICHES[slug];
  if (!niche || !VIEWS.includes(view)) return null;
  return { niche, view };
}

const VIEW_NAMES: Record<NicheView, string> = {
  landing: '',
  web: 'Web',
  redes: 'Redes',
  anuncios: 'Anuncios',
};

// Nombre de la página para el píxel y para el mensaje de WhatsApp: "Posadas · Redes".
export function pageName(niche: Niche, view: NicheView): string {
  return view === 'landing' ? niche.name : `${niche.name} · ${VIEW_NAMES[view]}`;
}
