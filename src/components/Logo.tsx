import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../config';

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

// Marca: el nombre y, al lado, la piedrita 3D que gira (la misma de los reels y las
// portadas). Mientras carga, o si el equipo no tiene WebGL, se ve una piedra quieta en SVG.
export default function Logo({ className = '' }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el || !hasWebGL()) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const load = () =>
      import('../lib/piedra')
        .then(({ mountPiedra }) => {
          if (cancelled) return;
          cleanup = mountPiedra(el, { spin: !prefersReducedMotion() });
          setReady(true);
        })
        .catch(() => {
          // Sin la piedra 3D queda la piedra quieta: no hace falta avisar.
        });
    // Se carga cuando la página ya está tranquila, para no frenar lo primero que se ve.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(load, { timeout: 2500 })
      : window.setTimeout(load, 1200);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup?.();
    };
  }, []);

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="text-lg font-extrabold tracking-[-0.03em]">StonyDev</span>
      <span className="relative inline-block h-8 w-8" aria-hidden="true">
        <svg
          viewBox="0 0 32 32"
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${ready ? 'opacity-0' : 'opacity-100'}`}
        >
          <path
            d="M7 18.6 10.4 9.8 18.9 7.6 25.6 11.9 26.2 19.4 20.3 24.9 11.6 24.6Z"
            fill="#6f94ff"
          />
          <path d="M10.4 9.8 18.9 7.6 17.2 15.1 7 18.6Z" fill="#b9ceff" />
          <path d="M18.9 7.6 25.6 11.9 26.2 19.4 17.2 15.1Z" fill="#4a78ff" />
          <path d="M7 18.6 17.2 15.1 20.3 24.9 11.6 24.6Z" fill="#ffb870" fillOpacity=".55" />
        </svg>
        <canvas
          ref={canvas}
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      </span>
    </span>
  );
}
