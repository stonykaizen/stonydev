import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { MODULES } from '../modules';
import { ModuleSlug } from '../types';
import { prefersReducedMotion } from '../config';

// El índice de servicios: filas grandes que llevan a la página de cada módulo.
// Al pasar el mouse, el azul de la marca entra desde la izquierda (CSS en index.css).
export default function ModuleIndex({
  exclude,
  title = 'Cinco servicios, una sola persona.',
  compact = false,
}: {
  exclude?: ModuleSlug;
  title?: string;
  compact?: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  const items = MODULES.filter((m) => m.slug !== exclude);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.module-row', {
        clipPath: 'inset(0 0 100% 0)',
        y: 24,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="border-t border-line"
    >
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <h2
          id="servicios-titulo"
          className="max-w-3xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
        >
          {title}
        </h2>
      </div>
      <ul className="mx-auto mt-10 max-w-7xl pb-20 md:pb-28">
        {items.map((m) => (
          <li key={m.slug} className="border-b border-line first:border-t">
            <a
              href={`/${m.slug}/`}
              className={`module-row grid items-center gap-x-8 gap-y-2 px-5 md:grid-cols-[1.25fr_1fr_auto] md:px-8 ${
                compact ? 'py-6' : 'py-8 md:py-10'
              }`}
            >
              <span
                className={`font-extrabold leading-none tracking-[-0.04em] ${
                  compact ? 'text-3xl md:text-4xl' : 'text-4xl md:text-6xl'
                }`}
              >
                {m.name}
              </span>
              <span className="module-meta max-w-[46ch] text-mute transition-colors duration-300">
                {m.line}
              </span>
              <span className="flex items-center gap-4">
                <span className="module-meta tabular text-sm font-bold whitespace-nowrap text-ember transition-colors duration-300">
                  {m.priceHint}
                </span>
                <ArrowRight className="module-arrow h-7 w-7 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
