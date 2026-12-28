import { useRef } from 'react';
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
import { GENERAL_FAQS, MODULES } from '../modules';
import { prefersReducedMotion, scrollToId, waLink, WA_DEFAULT_MESSAGE } from '../config';

export default function Home() {
  const hero = useRef<HTMLElement>(null);

  // El momento de la página: el titular sube palabra por palabra y la lista
  // de servicios se escribe debajo, uno tras otro.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.split-word', { yPercent: 110, duration: 1.2, stagger: 0.05 })
        .from('.hero-sub', { y: 16, opacity: 0, filter: 'blur(6px)', duration: 0.9 }, '-=0.8')
        .from('.hero-chip', { y: 12, opacity: 0, duration: 0.7, stagger: 0.06 }, '-=0.6')
        .from('.hero-cta', { y: 12, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.6');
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
          className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28"
        >
          {/* Piedra azul de la marca, fuera de foco, como único fondo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-[46%_54%_42%_58%/52%_44%_56%_48%] bg-volt opacity-40 blur-[120px]"
          />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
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
                className="hero-cta inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 text-lg font-bold text-ink transition-colors hover:bg-bone"
              >
                Contame tu proyecto
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => scrollToId('servicios')}
                className="hero-cta inline-flex items-center gap-2 rounded-full border border-line px-7 py-4 text-lg font-bold text-bone transition-colors hover:border-bone"
              >
                Ver servicios
                <ArrowDown className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <ModuleIndex />
        <Process />
        <Demos />
        <FaqList faqs={GENERAL_FAQS} />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
