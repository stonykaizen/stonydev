// Píxel de Meta: carga el script oficial solo si hay un ID configurado en SITE.metaPixelId.
// Eventos que manda el sitio:
// - PageView en cada página.
// - ViewContent en cada página de servicio (content_name = servicio).
// - Contact en cada clic a WhatsApp (cualquier enlace a wa.me).
// - Lead cuando se envía el formulario de contacto.
import { SITE } from '../config';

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

export function track(event: 'PageView' | 'ViewContent' | 'Contact' | 'Lead', params?: Params) {
  window.fbq?.('track', event, params);
}

export function initPixel(page: { name: string; category?: string }) {
  const id = SITE.metaPixelId;
  if (!id || typeof window === 'undefined' || window.fbq) return;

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

  // Un solo listener para todos los botones de WhatsApp del sitio.
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (link) track('Contact', { content_name: link.dataset.track || page.name });
    },
    { capture: true }
  );
}
