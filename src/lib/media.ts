import { ModuleSlug } from '../types';

// Videos generados con ElevenLabs y optimizados para web (sin audio, en bucle).
// Cada uno tiene webm (liviano), mp4 (compatibilidad) y un póster que queda
// siempre debajo: se ve mientras carga, si el video falla o con menos movimiento.
// En el celular se usa una versión más chica (720 px, H.264): pesa un tercio y
// el teléfono la decodifica sin trabarse.
export interface VideoSrc {
  webm: string;
  mp4: string;
  mobileMp4: string;
  poster: string;
  mobilePoster: string;
}

const v = (name: string): VideoSrc => ({
  webm: `/media/${name}.webm`,
  mp4: `/media/${name}.mp4`,
  mobileMp4: `/media/${name}-m.mp4`,
  poster: `/media/${name}.webp`,
  mobilePoster: `/media/${name}-m.webp`,
});

export const HERO_VIDEO = v('hero');

export const MODULE_VIDEOS: Record<ModuleSlug, VideoSrc> = {
  'desarrollo-de-software': v('software'),
  'paginas-web': v('web'),
  branding: v('branding'),
  'redes-sociales': v('redes'),
  publicidad: v('publicidad'),
};

export const AMBIENT_AUDIO = '/media/ambiente.mp3';

// Sin video cuando la persona pide menos movimiento o ahorro de datos.
export function canPlayVideo(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !conn?.saveData;
}
