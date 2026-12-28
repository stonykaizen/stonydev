import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../config';

// Franja de palabras grandes que corre sola y se acelera (y se inclina) con la
// velocidad del scroll. Dos filas en sentido contrario. Fuera de pantalla se pausa.
const WORDS = ['Software', 'Páginas web', 'Marca', 'Redes', 'Publicidad'];

function Row({ outline }: { outline?: boolean }) {
  const items = [...WORDS, ...WORDS];
  return (
    <div className="marquee-row flex w-max gap-10 pr-10 will-change-transform">
      {items.map((w, i) => (
        <span
          key={i}
          className={`flex items-center gap-10 text-[clamp(3rem,9vw,8rem)] font-extrabold leading-none tracking-[-0.04em] ${
            outline ? 'text-outline' : 'text-bone'
          }`}
        >
          {w}
          <span className="inline-block h-[0.28em] w-[0.28em] rounded-full bg-ember" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const rows = gsap.utils.toArray<HTMLElement>('.marquee-row');
      const tweens = rows.map((row, i) =>
        gsap.fromTo(
          row,
          { xPercent: i % 2 ? -50 : 0 },
          { xPercent: i % 2 ? 0 : -50, duration: 28, ease: 'none', repeat: -1 }
        )
      );
      // La velocidad del scroll empuja la franja; cada cuadro se va calmando sola.
      let push = 0;
      let active = false;
      const setSkew = gsap.quickSetter(rows, 'skewX', 'deg');
      const tick = () => {
        if (!active) return;
        push *= 0.9;
        const scale = 1 + Math.min(5, Math.abs(push) / 300);
        tweens.forEach((t) => t.timeScale(scale));
        setSkew(gsap.utils.clamp(-8, 8, -push / 250));
      };
      gsap.ticker.add(tick);
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          active = self.isActive;
          tweens.forEach((t) => (self.isActive ? t.play() : t.pause()));
        },
        onUpdate: (self) => {
          push = self.getVelocity();
        },
      });
      return () => gsap.ticker.remove(tick);
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-label="Servicios"
      className="overflow-hidden border-t border-line py-14 select-none md:py-20"
    >
      <div aria-hidden="true" className="flex flex-col gap-4">
        <Row />
        <Row outline />
      </div>
      <p className="sr-only">{WORDS.join(', ')}</p>
    </section>
  );
}
