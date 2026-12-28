import { useEffect, useRef, useState } from 'react';
import { VideoSrc, canPlayVideo } from '../lib/media';

// Celular o tablet: pantalla táctil sin mouse fino.
function isTouch(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
}

// Algunos teléfonos y tablets decodifican mal el video y muestran cuadros negros
// o verdes. Cada tanto se mira un cuadro chiquito: si quedó casi negro o verde,
// el video se saca y queda la imagen fija.
function frameLooksBroken(el: HTMLVideoElement, canvas: HTMLCanvasElement): boolean {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx || el.readyState < 2) return false;
  try {
    ctx.drawImage(el, 0, 0, canvas.width, canvas.height);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let r = 0;
    let g = 0;
    let b = 0;
    for (let i = 0; i < d.length; i += 4) {
      r += d[i];
      g += d[i + 1];
      b += d[i + 2];
    }
    const n = d.length / 4;
    r /= n;
    g /= n;
    b /= n;
    const nearBlack = (r + g + b) / 3 < 10;
    const green = g > r * 1.5 && g > b * 1.5 && g > 20;
    return nearBlack || green;
  } catch {
    return false;
  }
}

// Video de fondo: mudo, en bucle, sin controles.
// Debajo siempre hay una imagen fija (el póster). El video arranca invisible y
// aparece con un fundido recién cuando ya está reproduciendo, así nunca se ve
// el negro mientras carga. Al salir de pantalla se pausa y vuelve a la imagen;
// en el celular además se descarga, porque los teléfonos tienen pocos
// decodificadores y con varios videos abiertos algunos quedan en negro.
export default function BgVideo({
  src,
  className = '',
  eager = false,
}: {
  src: VideoSrc;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [allowed] = useState(canPlayVideo);
  const [touch] = useState(isTouch);
  const [playing, setPlaying] = useState(false);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !allowed || broken) return;

    const pick = touch
      ? src.mobileMp4
      : el.canPlayType('video/webm; codecs="vp9"')
        ? src.webm
        : src.mp4;

    // iOS y Android solo reproducen solos los videos mudos: se fija por las dudas.
    el.muted = true;
    el.defaultMuted = true;
    el.setAttribute('muted', '');

    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 9;
    let check: number | undefined;
    const giveUp = () => {
      window.clearInterval(check);
      el.pause();
      el.removeAttribute('src');
      el.load();
      setPlaying(false);
      setBroken(true);
    };
    const onPlaying = () => {
      window.clearInterval(check);
      // Primer vistazo enseguida (el video sigue invisible hasta pasarlo) y
      // después cada dos segundos mientras corre.
      if (frameLooksBroken(el, canvas)) {
        giveUp();
        return;
      }
      setPlaying(true);
      check = window.setInterval(() => {
        if (el.paused) return;
        if (frameLooksBroken(el, canvas)) giveUp();
      }, 2000);
    };
    const onStop = () => setPlaying(false);
    el.addEventListener('playing', onPlaying);
    el.addEventListener('error', onStop);
    el.addEventListener('emptied', onStop);

    const start = () => {
      if (!el.getAttribute('src')) el.src = pick;
      el.play().catch(() => setPlaying(false));
    };
    const stop = () => {
      window.clearInterval(check);
      el.pause();
      setPlaying(false);
      if (touch && el.getAttribute('src')) {
        el.removeAttribute('src');
        el.load();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      // En el celular solo corre el que está a la vista.
      { rootMargin: touch ? '0px' : eager ? '300px' : '150px', threshold: touch ? 0.2 : 0 }
    );
    io.observe(el);

    // Si la pestaña queda en segundo plano no tiene sentido seguir decodificando.
    const onVisibility = () => {
      if (document.hidden) el.pause();
      else if (el.getAttribute('src')) el.play().catch(() => undefined);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(check);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      el.removeEventListener('playing', onPlaying);
      el.removeEventListener('error', onStop);
      el.removeEventListener('emptied', onStop);
    };
  }, [allowed, broken, touch, eager, src]);

  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
      <img
        src={src.poster}
        srcSet={`${src.mobilePoster} 720w, ${src.poster} 1280w`}
        sizes="100vw"
        alt=""
        width={1280}
        height={720}
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {allowed && !broken ? (
        <video
          ref={ref}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          tabIndex={-1}
        />
      ) : null}
    </div>
  );
}
