import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowUpRight, Check, Heart, MessageCircle } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import SplitWords from '../components/SplitWords';
import FaqList from '../components/FaqList';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import NicheContact from '../components/NicheContact';
import Cursor from '../components/Cursor';
import Reveals from '../components/Reveals';
import { getModule } from '../modules';
import { Niche, NicheService, pageName, ServiceKey } from '../niches';
import { prefersReducedMotion, waLink } from '../config';

const KICKER: Record<ServiceKey, string> = {
  redes: 'Redes para',
  anuncios: 'Anuncios para',
};

// /<rubro>/redes/ y /<rubro>/anuncios/: el servicio contado para ese rubro.
// Qué incluye y los precios salen del servicio en modules.ts.
export default function NicheServicePage({
  niche,
  service,
}: {
  niche: Niche;
  service: ServiceKey;
}) {
  const s = niche.services[service];
  const m = getModule(s.module);
  const source = pageName(niche, service);
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ delay: 0.2, defaults: { ease: 'expo.out' } });
      tl.from('.hero-eyebrow', { y: 16, opacity: 0, duration: 0.8 })
        .from('.split-word', { yPercent: 110, duration: 1.1, stagger: 0.035 }, '-=0.5')
        .from('.hero-lead', { y: 14, opacity: 0, filter: 'blur(6px)', duration: 0.8 }, '-=0.7')
        .from('.hero-cta', { y: 12, opacity: 0, duration: 0.6 }, '-=0.5');

      const v = gsap.timeline({ delay: 0.6, defaults: { ease: 'expo.out' } });
      v.from('.mock-phone', { y: 60, opacity: 0, rotate: -4, duration: 1.4 })
        .from('.mock-tile', { scale: 0.6, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.9')
        .from('.mock-chip', { y: 16, opacity: 0, duration: 0.6, stagger: 0.15 }, '-=0.3');

      gsap.to('.mock-stage', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: '.svc-hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      gsap.from('.plan-row', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.plans', start: 'top 82%', once: true },
      });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <Nav />
      <main>
        <section
          aria-labelledby="servicio-titulo"
          className="svc-hero relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_80%_30%,rgb(10_61_240/0.45),transparent_70%),radial-gradient(40%_40%_at_10%_90%,rgb(255_178_94/0.12),transparent_70%)]"
          />
          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <a
                href={`/${niche.slug}/`}
                className="inline-flex items-center gap-1.5 text-sm text-mute transition-colors hover:text-bone"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {niche.label}
              </a>
              <p className="hero-eyebrow mt-8 text-lg font-bold text-ember">
                {KICKER[service]} {niche.audience.replace(/^Para /, '')}
              </p>
              <h1
                id="servicio-titulo"
                className="mt-3 max-w-[17ch] text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold leading-[0.98]"
              >
                <SplitWords text={s.headline} />
              </h1>
              <p className="hero-lead mt-7 max-w-[56ch] text-lg leading-relaxed text-mute md:text-xl">
                {s.intro}
              </p>
              <a
                href={waLink(s.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                data-track={`${source} hero`}
                data-magnetic
                className="hero-cta mt-9 inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 text-lg font-bold text-ink transition-colors hover:bg-bone"
              >
                Escribime por WhatsApp
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
            <div className="mock-stage relative mx-auto w-full max-w-sm">
              {s.visual === 'grid' ? <PostsMock s={s} /> : <AdMock s={s} />}
            </div>
          </div>
        </section>

        <section aria-labelledby="hoy-titulo" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2
              id="hoy-titulo"
              data-reveal="lines"
              className="max-w-3xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
            >
              Lo que pasa hoy
            </h2>
            <ul
              data-reveal="stagger"
              className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3"
            >
              {s.pains.map((p) => (
                <li key={p.title} className="bg-ink p-7 md:p-9">
                  <h3 className="text-xl font-bold leading-tight">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-mute">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="incluye-titulo" className="border-t border-line bg-ink-2">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.6fr] md:px-8 md:py-28">
            <div>
              <h2
                id="incluye-titulo"
                data-reveal="lines"
                className="text-3xl font-extrabold leading-[1.05] md:text-5xl"
              >
                Qué hago
              </h2>
              <h3 className="mt-10 text-lg font-bold text-ember">{s.topicsTitle}</h3>
              <ul className="mt-3 space-y-2 text-mute">
                {s.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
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

        <section aria-labelledby="proceso-titulo" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2
              id="proceso-titulo"
              data-reveal="lines"
              className="max-w-2xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
            >
              Cómo lo hago
            </h2>
            <ol
              data-reveal="stagger"
              className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
            >
              {s.steps.map((step, i) => (
                <li key={step.title} className="bg-ink p-7 md:p-8">
                  <span className="tabular text-sm font-bold text-ember">Paso {i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-mute">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="precio-titulo" className="border-t border-line bg-ink-2">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2
              id="precio-titulo"
              data-reveal="lines"
              className="text-3xl font-extrabold leading-[1.05] md:text-5xl"
            >
              {m.packages ? 'Planes y precios' : 'Precio'}
            </h2>
            {m.packages ? (
              <ul className="plans mt-10 divide-y divide-line border-y border-line">
                {m.packages.map((p) => (
                  <li
                    key={p.name}
                    className="plan-row grid gap-4 py-8 md:grid-cols-[1fr_1.4fr_auto] md:items-start md:gap-10"
                  >
                    <h3 className="flex flex-wrap items-center gap-3 text-2xl font-bold">
                      {p.name}
                      {p.soon && (
                        <span className="rounded-full border border-ember px-2.5 py-0.5 text-xs font-bold text-ember">
                          Próximamente
                        </span>
                      )}
                    </h3>
                    <div>
                      <p className="max-w-[52ch] leading-relaxed text-mute">{p.includes}</p>
                      {p.condition && <p className="mt-2 text-sm text-bone">{p.condition}</p>}
                    </div>
                    <p className="tabular text-3xl font-extrabold tracking-[-0.03em] md:text-right">
                      {p.monthly}
                      <span className="ml-1.5 text-sm font-bold text-mute">por mes</span>
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="plans mt-10 border-y border-line">
                <div className="plan-row grid gap-4 py-8 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
                  <p className="max-w-[60ch] text-lg leading-relaxed text-bone">
                    La gestión se arma a medida, según cuánto querés invertir y para qué fechas.
                    Contame y te paso un precio cerrado.
                  </p>
                  <a
                    href={waLink(s.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track={`${source} precio`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-bone px-6 py-3.5 font-bold text-ink transition-colors hover:bg-ember"
                  >
                    Consultá el precio
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
            {m.extraNote && (
              <p className="mt-6 max-w-[65ch] font-bold leading-relaxed text-ember">
                {m.extraNote}
              </p>
            )}
            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-mute">{m.pricingNote}</p>
          </div>
        </section>

        <FaqList faqs={s.faqs} />
        <NicheContact
          title="Contame de tu lugar."
          source={source}
          waMessage={s.waMessage}
          placeLabel={niche.placeLabel}
          unitsLabel={niche.unitsLabel}
          interests={s.interests}
        />
      </main>
      <Footer />
      <FloatingWhatsApp message={s.waMessage} />
      <Cursor />
      <Reveals />
    </div>
  );
}

// Celular con una grilla de publicaciones de ejemplo (fotos de las demos).
function PostsMock({ s }: { s: NicheService }) {
  return (
    <figure aria-label="Ejemplo de un perfil de Instagram con publicaciones" className="relative">
      <div className="mock-phone mx-auto w-[17rem] rounded-[2.4rem] border border-line bg-ink-2 p-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-line" aria-hidden="true" />
        <div className="rounded-[1.8rem] bg-bone p-3 text-ink">
          <p className="px-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5b6472]">
            Ejemplo
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {s.sampleImages.slice(0, 6).map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                width={200}
                height={200}
                decoding="async"
                className="mock-tile aspect-square w-full rounded-sm object-cover"
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mock-chip absolute -right-2 top-16 rounded-2xl border border-line bg-ink px-4 py-3 text-sm shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7)] sm:-right-10">
        <p className="font-bold text-ember">8 publicaciones</p>
        <p className="text-xs text-mute">por mes, aprobadas por vos</p>
      </div>
      <div className="mock-chip absolute -left-2 bottom-10 rounded-2xl border border-line bg-ink px-4 py-3 text-sm shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7)] sm:-left-10">
        <p className="font-bold">Informe del mes</p>
        <p className="text-xs text-mute">simple, sin jerga</p>
      </div>
      <figcaption className="sr-only">
        Ejemplo de perfil con publicaciones hechas con fotos de las demos de StonyDev.
      </figcaption>
    </figure>
  );
}

// Celular con un anuncio de ejemplo que lleva a WhatsApp.
function AdMock({ s }: { s: NicheService }) {
  return (
    <figure aria-label="Ejemplo de un anuncio en Instagram" className="relative">
      <div className="mock-phone mx-auto w-[17rem] rounded-[2.4rem] border border-line bg-ink-2 p-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-line" aria-hidden="true" />
        <div className="overflow-hidden rounded-[1.8rem] bg-bone text-ink">
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-sm font-bold">Cabañas de ejemplo</p>
              <p className="text-[11px] text-[#5b6472]">Publicidad</p>
            </div>
            <span className="rounded-full bg-[#eceee9] px-2 py-0.5 text-[10px] font-bold text-[#5b6472]">
              Ejemplo
            </span>
          </div>
          {s.sampleImages[0] && (
            <img
              src={s.sampleImages[0]}
              alt=""
              width={400}
              height={400}
              decoding="async"
              className="mock-tile aspect-square w-full object-cover"
            />
          )}
          <div className="flex items-center justify-between gap-2 px-4 py-3">
            <p className="text-sm font-bold leading-tight">Escapate este fin de semana largo</p>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#25D366] px-2.5 py-1.5 text-xs font-bold">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Enviar mensaje
            </span>
          </div>
          <div className="flex gap-3 px-4 pb-4 text-[#5b6472]">
            <Heart className="h-4 w-4" aria-hidden="true" />
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="mock-chip absolute -right-2 top-20 rounded-2xl border border-line bg-ink px-4 py-3 text-sm shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7)] sm:-right-10">
        <p className="font-bold text-ember">Directo a tu WhatsApp</p>
        <p className="text-xs text-mute">la consulta te llega a vos</p>
      </div>
      <div className="mock-chip absolute -left-2 bottom-10 rounded-2xl border border-line bg-ink px-4 py-3 text-sm shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7)] sm:-left-10">
        <p className="font-bold">Ajustes cada semana</p>
        <p className="text-xs text-mute">e informe a fin de mes</p>
      </div>
      <figcaption className="sr-only">
        Ejemplo de anuncio de unas cabañas con un botón para enviar mensaje por WhatsApp.
      </figcaption>
    </figure>
  );
}
