import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
  const counter = useRef<HTMLSpanElement>(null);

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
        // Barra de avance y número del servicio que está en pantalla.
        gsap.fromTo(
          '.reel-progress',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: () => `+=${distance()}`,
              scrub: true,
            },
          }
        );
        gsap.utils.toArray<HTMLElement>('.reel-panel').forEach((panel, i) => {
          ScrollTrigger.create({
            trigger: panel,
            containerAnimation: tween,
            start: 'left center',
            end: 'right center',
            onToggle: (self) => {
              if (self.isActive && counter.current) {
                counter.current.textContent = String(i + 1).padStart(2, '0');
              }
            },
          });
          gsap.from(panel.querySelectorAll('.reel-title-word'), {
            yPercent: 110,
            duration: 1,
            stagger: 0.06,
            ease: 'expo.out',
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left 70%' },
          });
          gsap.fromTo(
            panel.querySelector('.reel-media'),
            { scale: 1.35 },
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
          gsap.from(panel.querySelectorAll('.reel-title-word'), {
            yPercent: 110,
            duration: 1,
            stagger: 0.06,
            ease: 'expo.out',
            scrollTrigger: { trigger: panel, start: 'top 70%', once: true },
          });
          gsap.fromTo(
            panel.querySelector('.reel-media'),
            { scale: 1.2 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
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
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-8 px-5 md:px-8">
          <h2
            id="reel-titulo"
            data-reveal="lines"
            className="max-w-3xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
          >
            Todo lo digital de tu negocio, en un solo lugar.
          </h2>
          <div aria-hidden="true" className="hidden shrink-0 items-center gap-4 lg:flex">
            <span className="tabular text-sm font-bold text-ember">
              <span ref={counter}>01</span> / {String(MODULES.length).padStart(2, '0')}
            </span>
            <span className="relative block h-px w-40 bg-line">
              <span className="reel-progress absolute inset-0 origin-left bg-ember" />
            </span>
          </div>
        </div>
        <div
          ref={track}
          className="mt-10 flex flex-col gap-4 px-5 md:px-8 lg:w-max lg:flex-row lg:gap-6"
        >
          {MODULES.map((m, i) => (
            <a
              key={m.slug}
              href={`/${m.slug}/`}
              data-cursor="Ver"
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
                    <span className="sr-only">{m.name}</span>
                    {m.name.split(' ').map((w, j) => (
                      <span
                        key={j}
                        aria-hidden="true"
                        className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom"
                      >
                        <span className="reel-title-word inline-block">{w}</span>
                      </span>
                    ))}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-bone/80">{m.line}</p>
                </div>
                {/* En el celular la flecha va arriba a la derecha, lejos del botón de WhatsApp */}
                <span className="absolute top-5 right-5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bone text-ink transition-transform duration-500 group-hover:rotate-45 group-hover:bg-ember md:static md:h-14 md:w-14">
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
