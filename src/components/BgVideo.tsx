import { useEffect, useRef, useState } from 'react';
import { VideoSrc, canPlayVideo } from '../lib/media';

// Video de fondo: mudo, en bucle, sin controles. Carga recién cuando se acerca
// a la pantalla y se pausa al salir, así la página no pesa de entrada.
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
  const [load, setLoad] = useState(false);
  const [allowed] = useState(canPlayVideo);

  useEffect(() => {
    const el = ref.current;
    if (!el || !allowed) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          if (el.currentSrc) el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { rootMargin: eager ? '400px' : '200px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [allowed, eager]);

  // Las fuentes se agregan después del primer render: hay que pedirle al video
  // que las lea de nuevo y recién ahí darle play.
  useEffect(() => {
    const el = ref.current;
    if (!el || !load) return;
    el.load();
    el.play().catch(() => undefined);
  }, [load]);

  return (
    <video
      ref={ref}
      className={`object-cover ${className}`}
      poster={src.poster}
      muted
      loop
      playsInline
      autoPlay={allowed && load}
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    >
      {allowed && load ? (
        <>
          <source src={src.webm} type="video/webm" />
          <source src={src.mp4} type="video/mp4" />
        </>
      ) : null}
    </video>
  );
}
