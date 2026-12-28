export type ModuleSlug =
  'desarrollo-de-software' | 'paginas-web' | 'branding' | 'redes-sociales' | 'publicidad';

export interface Package {
  name: string;
  // Precios en pesos uruguayos, sin IVA. Vacío = no aplica.
  setup?: string;
  monthly?: string;
  includes: string;
  condition?: string;
  soon?: boolean;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Module {
  slug: ModuleSlug;
  name: string;
  // Una línea para el índice de la home.
  line: string;
  // Lo que se muestra a la derecha en el índice: "desde $12.900" o "a medida".
  priceHint: string;
  headline: string;
  intro: string;
  includes: string[];
  packages?: Package[];
  pricingNote: string;
  extraNote?: string;
  // Trabajos propios (proyectos y demos de Stony, no clientes).
  work?: WorkItem[];
  faqs: Faq[];
  related: ModuleSlug[];
  waMessage: string;
}

export interface WorkItem {
  name: string;
  // "Proyecto propio", "Demo", etc. Nunca un cliente que no aceptó aparecer.
  kind: string;
  text: string;
  // Captura opcional en public/. Sin captura se muestra como tarjeta de texto.
  image?: string;
}

export interface DemoProject {
  id: string;
  title: string;
  niche: string;
  image: string;
  demoUrl: string;
}
