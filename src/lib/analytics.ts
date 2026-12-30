// Google Analytics 4: carga gtag.js solo si hay un ID de medición en SITE.gaMeasurementId.
// Usa los mismos nombres de página que el píxel de Meta ("Posadas · Redes", etc.):
// - page_view en cada página, con content_group = nombre de la página.
// - contacto_whatsapp en cada clic a WhatsApp (content_name = el botón).
// - generate_lead cuando se envía el formulario de contacto.
import { SITE } from '../config';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type Params = Record<string, string | number>;

let pageName = '';

export function gaEvent(name: string, params?: Params) {
  window.gtag?.('event', name, { page_name: pageName, ...params });
}

export function initAnalytics(page: { name: string; category?: string }) {
  const id = SITE.gaMeasurementId;
  if (!id || typeof window === 'undefined' || window.gtag) return;
  pageName = page.name;

  window.dataLayer = window.dataLayer || [];
  // gtag.js espera el objeto arguments tal cual, no un array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', id, {
    content_group: page.name,
    page_name: page.name,
    ...(page.category ? { page_category: page.category } : {}),
  });
}
