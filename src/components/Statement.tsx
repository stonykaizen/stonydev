import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { prefersReducedMotion } from '../config';

// Momento de la página: el fondo se vuelve azul y la frase se va encendiendo
// palabra por palabra a medida que bajás. En computadora la sección queda fija
// mientras se lee; en el celular solo se enciende, sin fijarse.
const TEXT =
  'Una sola persona hace tu software, tu web, tu marca, tus redes y tus anuncios. Nada se pierde entre intermediarios.';
const STRONG = new Set(['software,', 'web,', 'marca,', 'redes', 'anuncios.']);

export default function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const words = gsap.utils.toArray<HTMLElement>('.st-word');
      const mm = gsap.matchMedia();
      mm.add({ desktop: '(min-width: 1024px)', mobile: '(max-width: 1023px)' }, (ctx) => {
        const desktop = ctx.conditions?.desktop;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: desktop ? 'top top' : 'top 75%',
            end: desktop ? '+=140%' : 'bottom 40%',
            pin: desktop,
            scrub: 0.6,
          },
        });
        tl.fromTo(
          root.current,
          { backgroundColor: 'rgb(12 16 22)' },
          { backgroundColor: 'rgb(10 61 240)', duration: 0.25, ease: 'none' }
        )
          .fromTo(
            words,
            { opacity: 0.14 },
            { opacity: 1, stagger: 0.05, duration: 0.3, ease: 'none' },
            0.1
          )
          .to('.st-sign', { opacity: 1, y: 0, duration: 0.2 }, '>-0.1');
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-label="Cómo trabajo"
      className="relative flex min-h-[80svh] items-center overflow-hidden border-t border-line bg-ink lg:h-screen"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8">
        <p className="max-w-[22ch] text-[clamp(2rem,5.4vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
          {TEXT.split(' ').map((w, i) => (
            <span key={i} className={`st-word ${STRONG.has(w) ? 'text-ember' : ''}`}>
              {w}{' '}
            </span>
          ))}
        </p>
        <p className="st-sign mt-10 translate-y-3 text-lg text-bone/80 opacity-0 md:text-xl">
          — Stony, desde Uruguay
        </p>
      </div>
    </section>
  );
}
