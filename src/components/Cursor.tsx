import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../config';

// Cursor propio para computadoras con mouse: un punto que sigue al puntero y
// un anillo que llega un poco después. Sobre links y videos el anillo crece y
// muestra una palabra (data-cursor="Ver"). Los botones con data-magnetic se
// acercan al puntero. En pantallas táctiles no se monta nada.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  // Es una web sin render en servidor: se puede decidir al primer render.
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !prefersReducedMotion()
  );

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    const d = dot.current;
    const r = ring.current;
    gsap.set([d, r], { xPercent: -50, yPercent: -50 });
    const dx = gsap.quickTo(d, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(d, 'y', { duration: 0.12, ease: 'power3' });
    const rx = gsap.quickTo(r, 'x', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(r, 'y', { duration: 0.5, ease: 'power3' });

    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.to([d, r], { opacity: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const leave = () => {
      shown = false;
      gsap.to([d, r], { opacity: 0, duration: 0.3 });
    };

    const over = (e: PointerEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>(
        '[data-cursor], a, button, summary, select'
      );
      if (!target) {
        setLabel('');
        gsap.to(r, { scale: 1, duration: 0.4, ease: 'expo.out' });
        gsap.to(d, { scale: 1, duration: 0.3 });
        return;
      }
      const text = target.dataset.cursor ?? '';
      setLabel(text);
      gsap.to(r, { scale: text ? 2.6 : 1.6, duration: 0.5, ease: 'expo.out' });
      gsap.to(d, { scale: text ? 0 : 0.5, duration: 0.3 });
    };

    // Botones magnéticos: se corren hacia el puntero y vuelven con rebote.
    const magnets = gsap.utils.toArray<HTMLElement>('[data-magnetic]');
    const cleanups = magnets.map((el) => {
      const mx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
      const my = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
      const onMove = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        mx((e.clientX - (b.left + b.width / 2)) * 0.3);
        my((e.clientY - (b.top + b.height / 2)) * 0.3);
      };
      const onLeave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
      };
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    });

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
      cleanups.forEach((c) => c());
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={ring} aria-hidden="true" className="cursor-ring">
        <span className="cursor-label">{label}</span>
      </div>
      <div ref={dot} aria-hidden="true" className="cursor-dot" />
    </>
  );
}
