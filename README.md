# stonydev.com

Sitio de **StonyDev** (Uruguay), el estudio de Stony: soluciones digitales con un solo
responsable de punta a punta. Una home y una página por servicio: desarrollo de software,
páginas web, branding, redes sociales y publicidad en Meta.

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS 4** (plugin de Vite)
- **GSAP** (+ ScrollTrigger) para animaciones — respetando `prefers-reduced-motion`
- Demos estáticas por nicho en `public/demos/` (HTML/CSS puro, `noindex`)

## Desarrollo

```bash
npm install
npm run dev        # servidor local en :3000
npm run lint       # typecheck (tsc --noEmit)
npm run build      # build de producción en dist/
npm run preview    # sirve el build
```

## Estructura

```
index.html             # home (data-page="home")
<servicio>/index.html  # una entrada por servicio (data-page="<slug>"), ver vite.config.ts
src/
  config.ts            # contacto, WhatsApp, ID del píxel, helpers
  modules.ts           # contenido y precios de cada servicio + preguntas generales
  data.ts              # demos de ejemplo
  lib/pixel.ts         # píxel de Meta (inactivo si no hay ID)
  pages/               # Home.tsx y ModulePage.tsx
  components/          # secciones compartidas
public/
  demos/               # demos navegables por nicho (con banner de atribución)
  projects/            # imágenes WebP self-hosted de los proyectos
  og.png               # imagen social 1200x630
  robots.txt, sitemap.xml
```

## Convenciones

- **Todo CTA de comunicación deriva a WhatsApp** (`SITE.whatsappNumber` en `src/config.ts`);
  el número se cambia en un solo lugar.
- Los iconos de `lucide-react` se importan **por nombre** (nunca `import *`).
- **Píxel de Meta:** se activa poniendo el ID en la variable de entorno `VITE_META_PIXEL_ID`
  (en Vercel). Sin ID no se carga nada. Envía PageView en todas las páginas, ViewContent en
  las de servicio, Contact al tocar un enlace de WhatsApp y Lead al mandar el formulario.
- **Google Analytics 4:** se activa con `VITE_GA_MEASUREMENT_ID` (en Vercel). Sin ID no se carga
  nada. Manda page_view con el nombre de la página como `content_group` (los mismos nombres que
  el píxel), `contacto_whatsapp` al tocar WhatsApp y `generate_lead` al mandar el formulario.
- Los precios salen del documento "Precios y paquetes de StonyDev" (pesos uruguayos, sin IVA).
- La auditoría de mejoras pendientes vive en [`MEJORAS.md`](./MEJORAS.md).

## Videos y sonido

- `public/media/` tiene los videos de fondo (portada y uno por servicio) hechos con ElevenLabs, en `webm` y `mp4` sin audio, en bucle, con un póster `jpg`.
- Cargan recién cuando están cerca de la pantalla y se pausan al salir. Con "reducir movimiento" o ahorro de datos solo se ve el póster.
- El sonido de fondo (`ambiente.mp3`) nunca arranca solo: se activa con el botón "Activar sonido".
