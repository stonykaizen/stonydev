import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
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
import SoundToggle from '../components/SoundToggle';
import Cursor from '../components/Cursor';
import Reveals from '../components/Reveals';
import { MODULE_VIDEOS } from '../lib/media';
import { getModule } from '../modules';
import { ModuleSlug } from '../types';
import { prefersReducedMotion, waLink } from '../config';

export default function ModulePage({ slug }: { slug: ModuleSlug }) {
  const m = getModule(slug);
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // El video entra por una ventana que se abre y, al bajar, se cierra a una tarjeta.
      gsap.fromTo(
        '.module-frame',
        { clipPath: 'inset(18% 14% 18% 14% round 28px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.6, ease: 'expo.inOut' }
      );
      gsap.fromTo('.module-video', { scale: 1.35 }, { scale: 1, duration: 2.2, ease: 'expo.out' });
      const st = { trigger: '.module-hero', start: 'top top', end: 'bottom top', scrub: true };
      // Recortar el marco con el scroll se ve bien con mouse, pero en el celular
      // obliga a repintar todo el video en cada cuadro y traba el scroll.
      if (!window.matchMedia('(pointer: coarse)').matches) {
        gsap.to('.module-frame', {
          clipPath: 'inset(6% 4% 10% 4% round 28px)',
          ease: 'none',
          immediateRender: false,
          scrollTrigger: st,
        });
      }
      gsap.to('.module-video', { yPercent: 12, opacity: 0.4, ease: 'none', scrollTrigger: st });
      const tl = gsap.timeline({ delay: 0.7, defaults: { ease: 'expo.out' } });
      tl.from('.module-name', { y: 20, opacity: 0, duration: 0.8 })
        .from('.split-word', { yPercent: 110, duration: 1.1, stagger: 0.04 }, '-=0.5')
        .from('.module-intro', { y: 14, opacity: 0, filter: 'blur(6px)', duration: 0.8 }, '-=0.7')
        .from('.module-cta', { y: 12, opacity: 0, duration: 0.6 }, '-=0.5');

      gsap.from('.package-row', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 1,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.packages', start: 'top 80%', once: true },
      });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <Nav current={slug} />
      <main>
        <section
          aria-labelledby="modulo-titulo"
          className="module-hero relative flex min-h-[88svh] items-end overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24"
        >
          <div className="module-frame absolute inset-0 overflow-hidden">
            <div className="module-video video-grain absolute inset-0">
              <BgVideo src={MODULE_VIDEOS[slug]} eager className="h-full w-full" />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-ink)_0%,rgb(12_16_22/0.78)_48%,rgb(12_16_22/0.2)_100%)]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
          />
          <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
            <a
              href="/#servicios"
              className="inline-flex items-center gap-1.5 text-sm text-mute transition-colors hover:text-bone"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Todos los servicios
            </a>
            <p className="module-name mt-8 text-lg font-bold text-ember">{m.name}</p>
            <h1
              id="modulo-titulo"
              className="mt-3 max-w-[18ch] text-[clamp(2.5rem,6.5vw,5rem)] font-extrabold leading-[0.98]"
            >
              <SplitWords text={m.headline} />
            </h1>
            <p className="module-intro mt-7 max-w-[60ch] text-lg leading-relaxed text-mute md:text-xl">
              {m.intro}
            </p>
            <a
              href={waLink(m.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-track={m.name}
              data-magnetic
              className="module-cta mt-9 inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 text-lg font-bold text-ink transition-colors hover:bg-bone"
            >
              Consultar por {m.name.toLowerCase()}
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section aria-labelledby="incluye-titulo" className="border-t border-line">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.6fr] md:px-8 md:py-28">
            <h2
              id="incluye-titulo"
              data-reveal="lines"
              className="text-3xl font-extrabold leading-[1.05] md:text-5xl"
            >
              Qué incluye
            </h2>
            <ul data-reveal="stagger" className="grid gap-x-10 sm:grid-cols-2">
              {m.includes.map((item) => (
                <li key={item} className="flex gap-3 border-b border-line py-5 leading-snug">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {m.work && m.work.length > 0 ? (
          <section aria-labelledby="trabajos-titulo" className="border-t border-line">
            <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
              <h2
                id="trabajos-titulo"
                data-reveal="lines"
                className="text-3xl font-extrabold leading-[1.05] md:text-5xl"
              >
                Trabajos propios
              </h2>
              <p className="mt-4 max-w-2xl text-mute">
                Cosas que hice para mí o como ejemplo. No son clientes.
              </p>
              <ul
                data-reveal="stagger"
                className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
              >
                {m.work.map((w) => (
                  <li key={w.name} className="flex flex-col bg-ink p-6 md:p-8">
                    {w.image ? (
                      <img
                        src={w.image}
                        alt={`Captura de ${w.name}`}
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={500}
                        className="mb-6 aspect-[16/10] w-full rounded-sm object-cover"
                      />
                    ) : null}
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ember">
                      {w.kind}
                    </span>
                    <h3 className="mt-3 text-xl font-bold leading-tight">{w.name}</h3>
                    <p className="mt-3 leading-relaxed text-mute">{w.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="precios-titulo" className="border-t border-line bg-ink-2">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2
              id="precios-titulo"
              data-reveal="lines"
              className="text-3xl font-extrabold leading-[1.05] md:text-5xl"
            >
              {m.packages ? 'Paquetes y precios' : 'Precio'}
            </h2>

            {m.packages ? (
              <ul className="packages mt-10 divide-y divide-line border-y border-line">
                {m.packages.map((p) => (
                  <li
                    key={p.name}
                    className="package-row grid gap-4 py-8 md:grid-cols-[1fr_1.4fr_auto] md:items-start md:gap-10"
                  >
                    <div>
                      <h3 className="flex flex-wrap items-center gap-3 text-2xl font-bold">
                        {p.name}
                        {p.soon && (
                          <span className="rounded-full border border-ember px-2.5 py-0.5 text-xs font-bold text-ember">
                            Próximamente
                          </span>
                        )}
                      </h3>
                    </div>
                    <div>
                      <p className="max-w-[52ch] leading-relaxed text-mute">{p.includes}</p>
                      {p.condition && <p className="mt-2 text-sm text-bone">{p.condition}</p>}
                    </div>
                    <div className="tabular md:text-right">
                      {p.setup && (
                        <p className="text-3xl font-extrabold tracking-[-0.03em]">
                          {p.setup}
                          <span className="ml-1.5 text-sm font-bold text-mute">armado</span>
                        </p>
                      )}
                      {p.monthly && (
                        <p
                          className={
                            p.setup
                              ? 'mt-1 text-lg font-bold text-mute'
                              : 'text-3xl font-extrabold tracking-[-0.03em]'
                          }
                        >
                          {p.setup ? '+ ' : ''}
                          {p.monthly}
                          <span className="ml-1.5 text-sm font-bold text-mute">por mes</span>
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}

            <p
              className={`max-w-[65ch] leading-relaxed ${m.packages ? 'mt-6 text-sm text-mute' : 'mt-6 text-lg text-bone'}`}
            >
              {m.pricingNote}
            </p>
            {m.extraNote && (
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-mute">{m.extraNote}</p>
            )}
          </div>
        </section>

        <Process />
        {slug === 'paginas-web' || slug === 'desarrollo-de-software' ? <Demos /> : null}
        <FaqList faqs={m.faqs} />
        <ModuleIndex exclude={slug} compact title="Lo que suele ir junto" />
        <Contact preset={slug} />
      </main>
      <Footer />
      <FloatingWhatsApp message={m.waMessage} />
      <SoundToggle />
      <Cursor />
      <Reveals />
    </div>
  );
}
