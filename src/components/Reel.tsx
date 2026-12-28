import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import BgVideo from './BgVideo';
import { MODULES } from '../modules';
import { MODULE_VIDEOS } from '../lib/media';
import { prefersReducedMotion } from '../config';

// Los cinco servicios en movimiento. En pantallas grandes la sección queda fija
// y los paneles pasan de costado con el scroll; en el celular van uno abajo del otro.
export default function Reel() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const el = track.current;
        if (!el) return;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>('.reel-panel').forEach((panel) => {
          gsap.fromTo(
            panel.querySelector('.reel-media'),
            { scale: 1.25 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });
      });
      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('.reel-panel').forEach((panel) => {
          gsap.from(panel, {
            clipPath: 'inset(12% 8% 12% 8% round 12px)',
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: panel, start: 'top 85%', once: true },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-labelledby="reel-titulo"
      className="overflow-hidden border-t border-line"
    >
      <div className="flex min-h-screen flex-col justify-center py-16 lg:h-screen lg:py-0">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <h2
            id="reel-titulo"
            className="max-w-3xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
          >
            Todo lo digital de tu negocio, en un solo lugar.
          </h2>
        </div>
        <div
          ref={track}
          className="mt-10 flex flex-col gap-4 px-5 md:px-8 lg:w-max lg:flex-row lg:gap-6"
        >
          {MODULES.map((m, i) => (
            <a
              key={m.slug}
              href={`/${m.slug}/`}
              className="reel-panel group relative block aspect-[16/10] overflow-hidden rounded-lg lg:aspect-auto lg:h-[62vh] lg:w-[72vw] xl:w-[60vw]"
            >
              <div className="reel-media video-grain absolute inset-0">
                <BgVideo src={MODULE_VIDEOS[m.slug]} className="h-full w-full" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-10">
                <div>
                  <span className="tabular text-sm font-bold text-ember">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 text-3xl font-extrabold leading-none tracking-[-0.03em] md:text-6xl">
                    {m.name}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-bone/80">{m.line}</p>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-bone text-ink transition-transform duration-500 group-hover:rotate-45 group-hover:bg-ember">
                  <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
                  <span className="sr-only">Ver {m.name}</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
