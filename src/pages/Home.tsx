import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import SplitWords from '../components/SplitWords';
import ModuleIndex from '../components/ModuleIndex';
import Process from '../components/Process';
import Demos from '../components/Demos';
import FaqList from '../components/FaqList';
import Contact from '../components/Contact';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import BgVideo from '../components/BgVideo';
import Reel from '../components/Reel';
import SoundToggle from '../components/SoundToggle';
import Intro, { introWillPlay, INTRO_SECONDS } from '../components/Intro';
import Marquee from '../components/Marquee';
import Statement from '../components/Statement';
import Cursor from '../components/Cursor';
import Reveals from '../components/Reveals';
import { HERO_VIDEO } from '../lib/media';
import { GENERAL_FAQS, MODULES } from '../modules';
import { prefersReducedMotion, scrollToId, waLink, WA_DEFAULT_MESSAGE } from '../config';

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  // Se decide al renderizar, antes de que el telón marque la visita como vista.
  const [withIntro] = useState(introWillPlay);

  // La entrada: el video arranca dentro de una ventana chica que se abre hasta
  // ocupar toda la pantalla, el titular sube palabra por palabra y después todo
  // lo demás. Al bajar, el video se achica de nuevo a una tarjeta y se oscurece.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const delay = withIntro ? INTRO_SECONDS - 0.35 : 0.1;
      const tl = gsap.timeline({ delay, defaults: { ease: 'expo.out' } });
      tl.fromTo(
        '.hero-frame',
        { clipPath: 'inset(22% 18% 22% 18% round 28px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.8, ease: 'expo.inOut' }
      )
        .fromTo('.hero-video', { scale: 1.35 }, { scale: 1, duration: 2.2 }, 0)
        .from('.split-word', { yPercent: 110, duration: 1.2, stagger: 0.05 }, 0.9)
        .from('.hero-sub', { y: 16, opacity: 0, filter: 'blur(6px)', duration: 0.9 }, '-=0.8')
        .from('.hero-chip', { y: 12, opacity: 0, duration: 0.7, stagger: 0.06 }, '-=0.6')
        .from('.hero-cta', { y: 12, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.6')
        .from('.hero-scroll', { opacity: 0, duration: 0.6 }, '-=0.4');

      const st = { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true };
      // Recortar el marco con el scroll se ve bien con mouse, pero en el celular
      // obliga a repintar todo el video en cada cuadro y traba el scroll.
      if (!window.matchMedia('(pointer: coarse)').matches) {
        gsap.to('.hero-frame', {
          clipPath: 'inset(6% 4% 10% 4% round 28px)',
          ease: 'none',
          immediateRender: false,
          scrollTrigger: st,
        });
      }
      gsap.to('.hero-video', { yPercent: 12, opacity: 0.35, ease: 'none', scrollTrigger: st });
      gsap.to('.hero-content', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: st });
      gsap.to('.hero-scroll-line', {
        scaleY: 0,
        transformOrigin: 'top',
        repeat: -1,
        yoyo: true,
        duration: 1.1,
        ease: 'power2.inOut',
      });
    },
    { scope: hero }
  );

  return (
    <>
      <Nav />
      <main>
        <section
          ref={hero}
          aria-labelledby="hero-titulo"
          className="relative flex min-h-[100svh] items-end overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28"
        >
          {/* Video hecho con ElevenLabs: el escritorio de un estudio de una persona, de noche */}
          <div className="hero-frame absolute inset-0 overflow-hidden">
            <div className="hero-video video-grain absolute inset-0">
              <BgVideo src={HERO_VIDEO} eager className="h-full w-full" />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-ink)_0%,rgb(12_16_22/0.72)_45%,rgb(12_16_22/0.15)_100%)]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
          />
          <div className="hero-content relative mx-auto w-full max-w-7xl px-5 md:px-8">
            <h1
              id="hero-titulo"
              className="max-w-[16ch] text-[clamp(2.75rem,8vw,6rem)] font-extrabold leading-[0.95]"
            >
              <SplitWords text="Soluciones digitales para que tu negocio se vea, se encuentre y venda." />
            </h1>
            <p className="hero-sub mt-8 max-w-[58ch] text-lg leading-relaxed text-mute md:text-xl">
              Soy Stony. Desde Uruguay hago software a medida, páginas web, branding, redes y
              publicidad en Meta. Un solo responsable de punta a punta: hablás siempre conmigo.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Servicios">
              {MODULES.map((m) => (
                <li key={m.slug} className="hero-chip">
                  <a
                    href={`/${m.slug}/`}
                    className="inline-block rounded-full border border-line px-4 py-2 text-sm text-bone transition-colors hover:border-ember hover:text-ember"
                  >
                    {m.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={waLink(WA_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                data-track="Portada"
                data-magnetic
                className="hero-cta inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 text-lg font-bold text-ink transition-colors hover:bg-bone"
              >
                Contame tu proyecto
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => scrollToId('servicios')}
                data-magnetic
                className="hero-cta inline-flex items-center gap-2 rounded-full border border-line px-7 py-4 text-lg font-bold text-bone transition-colors hover:border-bone"
              >
                Ver servicios
                <ArrowDown className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="hero-scroll absolute right-8 bottom-10 hidden flex-col items-center gap-3 text-xs tracking-[0.2em] text-mute uppercase md:flex"
          >
            <span className="[writing-mode:vertical-rl]">Bajá</span>
            <span className="hero-scroll-line block h-14 w-px bg-ember" />
          </div>
        </section>

        <Marquee />
        <Reel />
        <ModuleIndex />
        <Statement />
        <Process />
        <Demos />
        <FaqList faqs={GENERAL_FAQS} />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <SoundToggle />
      <Cursor />
      <Reveals />
      <Intro />
    </>
  );
}
