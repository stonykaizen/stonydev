import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import SplitWords from '../components/SplitWords';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import Cursor from '../components/Cursor';
import Reveals from '../components/Reveals';
import { getModule } from '../modules';
import { Niche } from '../niches';
import { prefersReducedMotion, waLink } from '../config';

// /<rubro>/: página corta para el enlace de la bio. Tres tarjetas (web, redes y
// anuncios) que llevan a la página de cada servicio, y un solo WhatsApp al final.
export default function NicheLanding({ niche }: { niche: Niche }) {
  const root = useRef<HTMLDivElement>(null);
  const web = getModule('paginas-web').packages?.find((p) =>
    p.name.toLowerCase().includes(niche.slug)
  );
  const redes = getModule(niche.services.redes.module).packages?.find((p) => !p.soon);
  const anuncios = getModule(niche.services.anuncios.module).packages?.find((p) => !p.soon);

  // Web arriba, redes y anuncios abajo. Cada tarjeta lleva a su página propia.
  const cards = [
    {
      href: `/${niche.slug}/web/`,
      kicker: 'Web',
      ...niche.webCard,
      price: web ? `${web.setup} + ${web.monthly} por mes` : 'Consultá',
      soon: web?.soon,
    },
    {
      href: `/${niche.slug}/redes/`,
      kicker: 'Redes',
      ...niche.services.redes.card,
      price: redes ? `Desde ${redes.monthly} por mes` : 'Consultá',
      soon: redes?.soon,
    },
    {
      href: `/${niche.slug}/anuncios/`,
      kicker: 'Anuncios',
      ...niche.services.anuncios.card,
      price: anuncios ? `Desde ${anuncios.monthly} por mes` : 'Consultá',
      soon: false,
    },
  ];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ delay: 0.2, defaults: { ease: 'expo.out' } });
      tl.from('.hero-eyebrow', { y: 16, opacity: 0, duration: 0.8 })
        .from('.split-word', { yPercent: 110, duration: 1.1, stagger: 0.04 }, '-=0.5')
        .from('.hero-lead', { y: 14, opacity: 0, filter: 'blur(6px)', duration: 0.8 }, '-=0.7')
        .from(
          '.niche-card',
          {
            clipPath: 'inset(12% 6% 12% 6% round 24px)',
            opacity: 0,
            y: 40,
            duration: 1.3,
            stagger: 0.15,
          },
          '-=0.5'
        )
        .from('.niche-card-img', { scale: 1.25, duration: 1.8, stagger: 0.15 }, '<');
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <Nav />
      <main>
        <section
          aria-labelledby="rubro-titulo"
          className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_10%,rgb(10_61_240/0.45),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-5xl px-5 md:px-8">
            <p className="hero-eyebrow text-lg font-bold text-ember">{niche.audience}</p>
            <h1
              id="rubro-titulo"
              className="mt-3 max-w-[18ch] text-[clamp(2.3rem,6vw,4.4rem)] font-extrabold leading-[0.98]"
            >
              <SplitWords text={niche.landing.headline} />
            </h1>
            <p className="hero-lead mt-6 max-w-[52ch] text-lg leading-relaxed text-mute md:text-xl">
              {niche.landing.intro}
            </p>

            <ul className="mt-12 grid gap-6">
              {cards.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    data-cursor="Ver"
                    className="niche-card group grid overflow-hidden rounded-3xl border border-line bg-ink-2 transition-colors hover:border-mute md:grid-cols-[1.1fr_1fr]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-72">
                      <img
                        src={c.image}
                        alt=""
                        loading="eager"
                        decoding="async"
                        width={800}
                        height={500}
                        className="niche-card-img absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-bold text-bone backdrop-blur">
                        Foto de ejemplo
                      </span>
                    </div>
                    <div className="flex flex-col justify-between gap-8 p-7 md:p-9">
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.14em] text-ember">
                          {c.kicker}
                        </p>
                        <h2 className="mt-3 text-3xl font-extrabold leading-[1.05] md:text-4xl">
                          {c.title}
                        </h2>
                        <p className="mt-4 max-w-[44ch] leading-relaxed text-mute">{c.text}</p>
                      </div>
                      <div className="flex items-end justify-between gap-4">
                        <p className="tabular flex flex-wrap items-center gap-2 font-bold">
                          {c.price}
                          {c.soon && (
                            <span className="rounded-full border border-ember px-2.5 py-0.5 text-xs font-bold text-ember">
                              Próximamente
                            </span>
                          )}
                        </p>
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bone text-ink transition-colors group-hover:bg-ember">
                          <ArrowUpRight
                            className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="hablemos-titulo" className="border-t border-line bg-volt">
          <div className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-24">
            <h2
              id="hablemos-titulo"
              data-reveal="lines"
              className="max-w-[20ch] text-4xl font-extrabold leading-[1.02] md:text-6xl"
            >
              ¿No sabés por cuál empezar? Charlemos.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-bone/85">
              Te respondo yo, en el día, y te digo con honestidad qué te sirve más hoy.
            </p>
            <a
              href={waLink(niche.landing.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-track={`${niche.name} inicio`}
              data-magnetic
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-bone px-7 py-4 text-lg font-bold text-ink transition-colors hover:bg-ember"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Escribime por WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp message={niche.landing.waMessage} />
      <Cursor />
      <Reveals />
    </div>
  );
}
