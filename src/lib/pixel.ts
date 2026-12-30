// Píxel de Meta: carga el script oficial solo si hay un ID configurado en SITE.metaPixelId.
// Eventos que manda el sitio:
// - PageView en cada página.
// - ViewContent en cada página de servicio (content_name = servicio).
// - Contact en cada clic a WhatsApp (cualquier enlace a wa.me).
// - Lead cuando se envía el formulario de contacto.
// Si hay ID de Google Analytics, cada evento también va a GA4 (ver analytics.ts).
import { SITE } from '../config';
import { gaEvent, initAnalytics } from './analytics';

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: FbqFn;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

type Params = Record<string, string | number>;

const GA_EVENTS: Partial<Record<string, string>> = {
  Contact: 'contacto_whatsapp',
  Lead: 'generate_lead',
};

export function track(event: 'PageView' | 'ViewContent' | 'Contact' | 'Lead', params?: Params) {
  window.fbq?.('track', event, params);
  const ga = GA_EVENTS[event];
  if (ga) gaEvent(ga, params);
}

let listening = false;

// Un solo listener para todos los botones de WhatsApp del sitio.
function listenWhatsAppClicks(pageName: string) {
  if (listening) return;
  listening = true;
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (link) track('Contact', { content_name: link.dataset.track || pageName });
    },
    { capture: true }
  );
}

// Arranca la medición de la página: Google Analytics y el píxel de Meta, cada uno solo si
// tiene su ID. Sin ningún ID no se carga nada.
export function initPixel(page: { name: string; category?: string }) {
  if (typeof window === 'undefined') return;
  initAnalytics(page);
  if (SITE.gaMeasurementId || SITE.metaPixelId) listenWhatsAppClicks(page.name);

  const id = SITE.metaPixelId;
  if (!id || window.fbq) return;

  // Equivalente tipado del fragmento base que da Meta.
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as FbqFn;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  fbq('init', id);
  track('PageView');
  if (page.category) {
    track('ViewContent', { content_name: page.name, content_category: page.category });
  }
}
