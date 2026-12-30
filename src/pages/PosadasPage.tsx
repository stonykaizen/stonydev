import { useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Globe,
  LayoutDashboard,
  MessageCircle,
  Users,
} from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import SplitWords from '../components/SplitWords';
import FaqList from '../components/FaqList';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import Cursor from '../components/Cursor';
import Reveals from '../components/Reveals';
import { getModule } from '../modules';
import { prefersReducedMotion, SITE, waLink } from '../config';
import { track } from '../lib/pixel';
import { Faq, Package } from '../types';

// Página solo para posadas y cabañas (enlace de la bio de @stonydev.posadas).
// Todo lo inventado (demos, consulta y panel de ejemplo) se marca como ejemplo.

const WA_MESSAGE = '¡Hola Stony! Vi la página para posadas y quiero consultarte por mi lugar.';

const PAINS = [
  {
    title: 'Las consultas llegan por todos lados',
    text: 'Instagram, WhatsApp, Facebook, llamadas. Cada huésped pregunta lo mismo y vos contestás de cero.',
  },
  {
    title: 'Sin web propia, el huésped no encuentra todo junto',
    text: 'Fotos, precios, cómo llegar y qué incluye cada cabaña quedan repartidos entre posteos y mensajes.',
  },
  {
    title: 'Las plataformas se quedan con una parte',
    text: 'Booking o Airbnb sirven para que te encuentren, pero cada reserva que entra por ahí te cuesta una comisión.',
  },
];

const PIECES = [
  {
    icon: Globe,
    title: 'Tu web',
    text: 'Tus cabañas o habitaciones con fotos, qué incluye cada una, ubicación y preguntas frecuentes. Pensada primero para el celular.',
  },
  {
    icon: MessageCircle,
    title: 'Consultas por WhatsApp',
    text: 'El huésped elige fechas y cantidad de personas, ve un precio estimado y te escribe con todo ya cargado. Vos respondés como siempre.',
  },
  {
    icon: LayoutDashboard,
    title: 'Tu panel',
    text: 'Cada consulta queda guardada en un panel: quién escribió, para qué fechas y cuáles se reservaron.',
    soon: true,
  },
];

const DEMOS = [
  {
    slug: 'rio-manso',
    name: 'Posada Río Manso',
    text: 'Cabañas frente al río, atardecer y muelle. Cálida y clásica.',
    image: '',
  },
  {
    slug: 'la-calandria',
    name: 'Chacra La Calandria',
    text: 'Turismo rural con molino, huerta y caballos. Verde y trigo.',
    image: '/demos/la-calandria/img/portada.webp',
  },
  {
    slug: 'arena-fina',
    name: 'Posada Arena Fina',
    text: 'Posada de playa con habitaciones. Luminosa, turquesa y coral.',
    image: '/demos/arena-fina/img/portada.webp',
  },
  {
    slug: 'monte-nativo',
    name: 'Cabañas Monte Nativo',
    text: 'Cabañas en el monte para desconectar. Nocturna y elegante.',
    image: '/demos/monte-nativo/img/portada.webp',
  },
];

const STEPS = [
  { title: 'Charlamos', text: 'Me contás cómo es tu lugar y cómo te llegan hoy las consultas.' },
  {
    title: 'Me pasás fotos y datos',
    text: 'Fotos, precios por noche, qué incluye cada cabaña y cómo llegar.',
  },
  { title: 'Armo y revisás', text: 'Te muestro la web andando y ajustamos lo que haga falta.' },
  { title: 'Sale en línea', text: 'Con tu dominio y el botón de WhatsApp a tu número.' },
];

const LATER = [
  'Respuestas automáticas a las preguntas de siempre',
  'Calendario de disponibilidad',
  'Señas en línea',
  'Otros idiomas',
];

const FAQS: Faq[] = [
  {
    q: '¿Tengo que dejar Booking o Airbnb?',
    a: 'No. Podés seguir en las plataformas. La web propia es para que los huéspedes que ya te conocen, o que te encuentran en Instagram, te escriban directo sin pasar por una comisión.',
  },
  {
    q: '¿Quién contesta las consultas?',
    a: 'Vos, desde tu WhatsApp, como hacés hoy. La diferencia es que la consulta te llega con las fechas, la cantidad de personas y el precio estimado ya escritos.',
  },
  {
    q: '¿Qué tengo que pasarte?',
    a: 'Fotos de las cabañas o habitaciones, precios por noche, qué incluye cada una, la ubicación y las preguntas que más te hacen. Si no tenés buenas fotos, lo vemos juntos.',
  },
  {
    q: '¿Puedo cambiar precios o fotos después?',
    a: 'Sí. La mensualidad incluye hasta 2 cambios chicos por mes, como actualizar precios de temporada o cambiar fotos.',
  },
  {
    q: '¿También me podés llevar el Instagram?',
    a: 'Sí. Con el plan Presencia armo el calendario del mes, diseño 8 publicaciones de imagen o carrusel y las publico en Instagram y Facebook. Vos aprobás antes y al final del mes te paso un informe simple.',
  },
  {
    q: '¿Se ve bien en el celular?',
    a: 'Sí, se arma primero para el celular, que es desde donde mira casi todo el mundo. Podés probarlo ahora en cualquiera de las demos.',
  },
];

export default function PosadasPage() {
  const root = useRef<HTMLDivElement>(null);
  // Precios tomados de modules.ts, así no hay dos versiones distintas.
  const redes = getModule('redes-sociales');
  const webPlan = getModule('paginas-web').packages?.find((p) => p.name.includes('posadas'));
  const redesPlan = redes.packages?.find((p) => p.name === 'Presencia');
  const plans: { label: string; pkg: Package; note?: string }[] = [
    ...(redesPlan
      ? [{ label: 'Instagram y Facebook de tu posada', pkg: redesPlan, note: redes.extraNote }]
      : []),
    ...(webPlan ? [{ label: 'Web propia', pkg: webPlan }] : []),
  ];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Texto del hero: cada palabra sube desde su máscara.
      const tl = gsap.timeline({ delay: 0.2, defaults: { ease: 'expo.out' } });
      tl.from('.hero-eyebrow', { y: 16, opacity: 0, duration: 0.8 })
        .from('.split-word', { yPercent: 110, duration: 1.1, stagger: 0.035 }, '-=0.5')
        .from('.hero-lead', { y: 14, opacity: 0, filter: 'blur(6px)', duration: 0.8 }, '-=0.7')
        .from('.hero-cta', { y: 12, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.5');

      // El ejemplo del celular cuenta la historia en orden: elige, consulta, llega, queda guardada.
      const phone = gsap.timeline({ delay: 0.6, defaults: { ease: 'expo.out' } });
      phone
        .from('.mock-phone', { y: 60, opacity: 0, rotate: -4, duration: 1.4 })
        .from('.mock-row', { x: -16, opacity: 0, duration: 0.6, stagger: 0.12 }, '-=0.8')
        .from(
          '.mock-price',
          { scale: 0.8, opacity: 0, duration: 0.7, ease: 'back.out(2)' },
          '-=0.2'
        )
        .to('.mock-btn', { scale: 0.94, duration: 0.12, ease: 'power2.in' }, '+=0.3')
        .to('.mock-btn', { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
        .from(
          '.mock-bubble',
          { y: 24, scale: 0.9, opacity: 0, duration: 0.8, transformOrigin: 'right bottom' },
          '-=0.3'
        )
        .from('.mock-panel', { y: 24, opacity: 0, duration: 0.8 }, '-=0.4');

      // Leve movimiento del celular al bajar.
      gsap.to('.mock-stage', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.posadas-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // La cuenta de la comisión se llena cuando entra en pantalla.
      gsap.from('.fee-bar', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.4,
        ease: 'expo.out',
        stagger: 0.2,
        scrollTrigger: { trigger: '.fee', start: 'top 80%', once: true },
      });

      gsap.from('.demo-card', {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.demo-grid', start: 'top 80%', once: true },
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
        {/* Hero */}
        <section
          aria-labelledby="posadas-titulo"
          className="posadas-hero relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_80%_30%,rgb(10_61_240/0.45),transparent_70%),radial-gradient(40%_40%_at_10%_90%,rgb(255_178_94/0.12),transparent_70%)]"
          />
          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <a
                href="/paginas-web/"
                className="inline-flex items-center gap-1.5 text-sm text-mute transition-colors hover:text-bone"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Páginas web
              </a>
              <p className="hero-eyebrow mt-8 text-lg font-bold text-ember">
                Para posadas y cabañas de Uruguay
              </p>
              <h1
                id="posadas-titulo"
                className="mt-3 max-w-[16ch] text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold leading-[0.98]"
              >
                <SplitWords text="Tu posada con web propia y las consultas directo a tu WhatsApp" />
              </h1>
              <p className="hero-lead mt-7 max-w-[56ch] text-lg leading-relaxed text-mute md:text-xl">
                Armo la web de tu posada o tus cabañas. El huésped elige fechas, ve un precio
                estimado y te escribe con todo ya cargado. Vos respondés como siempre.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={waLink(WA_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="Posadas hero"
                  data-magnetic
                  className="hero-cta inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 text-lg font-bold text-ink transition-colors hover:bg-bone"
                >
                  Escribime por WhatsApp
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="#demos"
                  className="hero-cta inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 font-bold text-bone transition-colors hover:border-mute"
                >
                  Ver demos
                </a>
              </div>
            </div>

            <div className="mock-stage relative mx-auto w-full max-w-sm">
              <PhoneMock />
            </div>
          </div>
        </section>

        {/* Dolores */}
        <section aria-labelledby="hoy-titulo" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2
              id="hoy-titulo"
              data-reveal="lines"
              className="max-w-3xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
            >
              Hoy los huéspedes te encuentran, pero cuesta que reserven.
            </h2>
            <ul
              data-reveal="stagger"
              className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3"
            >
              {PAINS.map((p) => (
                <li key={p.title} className="bg-ink p-7 md:p-9">
                  <h3 className="text-xl font-bold leading-tight">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-mute">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Qué recibís */}
        <section aria-labelledby="recibis-titulo" className="border-t border-line bg-ink-2">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2
              id="recibis-titulo"
              data-reveal="lines"
              className="max-w-3xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
            >
              Tres piezas que trabajan juntas.
            </h2>
            <ul data-reveal="stagger" className="mt-12 grid gap-6 md:grid-cols-3">
              {PIECES.map(({ icon: Icon, title, text, soon }) => (
                <li key={title} className="rounded-2xl border border-line bg-ink p-7 md:p-8">
                  <Icon className="h-7 w-7 text-ember" aria-hidden="true" />
                  <h3 className="mt-5 flex flex-wrap items-center gap-3 text-2xl font-bold">
                    {title}
                    {soon && (
                      <span className="rounded-full border border-ember px-2.5 py-0.5 text-xs font-bold text-ember">
                        Próximamente
                      </span>
                    )}
                  </h3>
                  <p className="mt-3 leading-relaxed text-mute">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Comisión */}
        <section aria-labelledby="comision-titulo" className="fee border-t border-line">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.2fr] md:px-8 md:py-28">
            <div>
              <h2
                id="comision-titulo"
                data-reveal="lines"
                className="text-3xl font-extrabold leading-[1.05] md:text-5xl"
              >
                Cada consulta directa es una comisión que no pagás.
              </h2>
              <p data-reveal="up" className="mt-5 max-w-[48ch] leading-relaxed text-mute">
                Las plataformas cobran comisión por reserva, en general desde un 15%. No hace falta
                dejarlas: la idea es que el huésped que ya te conoce reserve directo con vos.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-ink-2 p-7 md:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-ember">
                Ejemplo · 2 noches a US$ 100
              </p>
              <dl className="tabular mt-7 grid gap-7">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-bold">Por una plataforma</dt>
                    <dd className="text-2xl font-extrabold">US$ 170</dd>
                  </div>
                  <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-ink">
                    <div className="fee-bar h-full w-[85%] bg-mute" />
                    <div className="fee-bar h-full w-[15%] bg-[#ff6b5e]" />
                  </div>
                  <p className="mt-2 text-sm text-mute">US$ 30 se van en comisión.</p>
                </div>
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-bold">Directo por tu web</dt>
                    <dd className="text-2xl font-extrabold text-ember">US$ 200</dd>
                  </div>
                  <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-ink">
                    <div className="fee-bar h-full w-full bg-ember" />
                  </div>
                  <p className="mt-2 text-sm text-mute">Te escribe a vos y cobrás todo.</p>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Demos */}
        <section id="demos" aria-labelledby="demos-titulo" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2
                id="demos-titulo"
                data-reveal="lines"
                className="max-w-2xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
              >
                Probá cuatro demos desde tu celular.
              </h2>
              <p className="max-w-sm text-mute">
                Las cuatro son negocios inventados: precios y datos son de ejemplo, y las fotos
                están generadas con IA.
              </p>
            </div>
            <ul className="demo-grid mt-12 grid gap-6 sm:grid-cols-2">
              {DEMOS.map((d) => (
                <li key={d.slug} className="demo-card">
                  <a
                    href={`/demos/${d.slug}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Ver"
                    className="group block h-full overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-mute"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      {d.image ? (
                        <img
                          src={d.image}
                          alt={`Portada de la demo ${d.name}`}
                          loading="lazy"
                          decoding="async"
                          width={800}
                          height={500}
                          className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                        />
                      ) : (
                        <RiverArt />
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-4 p-5">
                      <div>
                        <p className="text-xs font-bold text-ember">Ejemplo · Demo en vivo</p>
                        <h3 className="mt-1 text-lg font-bold">{d.name}</h3>
                        <p className="text-sm text-mute">{d.text}</p>
                      </div>
                      <ArrowUpRight
                        className="mt-1 h-5 w-5 shrink-0 text-mute transition-colors group-hover:text-bone"
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cómo trabajo */}
        <section aria-labelledby="proceso-titulo" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2
              id="proceso-titulo"
              data-reveal="lines"
              className="max-w-2xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
            >
              Hablás siempre con la misma persona.
            </h2>
            <ol
              data-reveal="stagger"
              className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
            >
              {STEPS.map((s, i) => (
                <li key={s.title} className="bg-ink p-7 md:p-8">
                  <span className="tabular text-sm font-bold text-ember">Paso {i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-mute">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Precios */}
        <section aria-labelledby="precio-titulo" className="border-t border-line bg-ink-2">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2
              id="precio-titulo"
              data-reveal="lines"
              className="text-3xl font-extrabold leading-[1.05] md:text-5xl"
            >
              Precios
            </h2>
            <ul className="plans mt-10 divide-y divide-line border-y border-line">
              {plans.map(({ label, pkg, note }) => (
                <li
                  key={pkg.name}
                  className="plan-row grid gap-4 py-8 md:grid-cols-[1fr_1.4fr_auto] md:items-start md:gap-10"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-mute">
                      {label}
                    </p>
                    <h3 className="mt-2 flex flex-wrap items-center gap-3 text-2xl font-bold">
                      {pkg.name}
                      {pkg.soon && (
                        <span className="rounded-full border border-ember px-2.5 py-0.5 text-xs font-bold text-ember">
                          Próximamente
                        </span>
                      )}
                    </h3>
                  </div>
                  <div>
                    <p className="max-w-[52ch] leading-relaxed text-mute">{pkg.includes}</p>
                    {pkg.condition && <p className="mt-2 text-sm text-bone">{pkg.condition}</p>}
                    {note && <p className="mt-2 text-sm text-ember">{note}</p>}
                  </div>
                  <div className="tabular md:text-right">
                    {pkg.setup && (
                      <p className="text-3xl font-extrabold tracking-[-0.03em]">
                        {pkg.setup}
                        <span className="ml-1.5 text-sm font-bold text-mute">armado</span>
                      </p>
                    )}
                    {pkg.monthly && (
                      <p
                        className={
                          pkg.setup
                            ? 'mt-1 text-lg font-bold text-mute'
                            : 'text-3xl font-extrabold tracking-[-0.03em]'
                        }
                      >
                        {pkg.setup ? '+ ' : ''}
                        {pkg.monthly}
                        <span className="ml-1.5 text-sm font-bold text-mute">por mes</span>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[65ch] text-sm leading-relaxed text-mute">
              Precios en pesos uruguayos, sin IVA. La mensualidad de la web se cobra desde el mes en
              que se publica. La inversión en anuncios no está incluida. Si querés la web, escribime
              y te aviso apenas esté lista para arrancar.
            </p>

            <h3 className="mt-16 text-xl font-bold">Más adelante en la web</h3>
            <ul data-reveal="stagger" className="mt-5 grid gap-x-10 sm:grid-cols-2">
              {LATER.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-line py-4 leading-snug text-mute"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-mute" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqList faqs={FAQS} />
        <PosadaContact />
      </main>
      <Footer />
      <FloatingWhatsApp message={WA_MESSAGE} />
      <Cursor />
      <Reveals />
    </div>
  );
}

// Celular de ejemplo: la consulta que arma el huésped, cómo le llega al dueño y el panel.
function PhoneMock() {
  return (
    <figure aria-label="Ejemplo de cómo funciona una consulta" className="relative pb-10">
      <div className="mock-phone relative mx-auto w-[17rem] rounded-[2.4rem] border border-line bg-ink-2 p-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-line" aria-hidden="true" />
        <div className="rounded-[1.8rem] bg-bone p-5 text-ink">
          <p className="mock-row text-xs font-bold uppercase tracking-[0.12em] text-[#5b6472]">
            Ejemplo
          </p>
          <p className="mock-row mt-1 text-xl font-extrabold tracking-[-0.03em]">Cabaña Sauce</p>
          <div className="mock-row mt-4 flex items-center gap-2 rounded-xl border border-[#dfe2dc] px-3 py-2.5 text-sm">
            <CalendarDays className="h-4 w-4 text-[#0a3df0]" aria-hidden="true" />
            sáb 10 ene – lun 12 ene
          </div>
          <div className="mock-row mt-2 flex items-center gap-2 rounded-xl border border-[#dfe2dc] px-3 py-2.5 text-sm">
            <Users className="h-4 w-4 text-[#0a3df0]" aria-hidden="true" />2 personas
          </div>
          <div className="mock-price mt-4 flex items-baseline justify-between">
            <span className="text-sm text-[#5b6472]">Precio estimado</span>
            <span className="tabular text-2xl font-extrabold">US$ 190</span>
          </div>
          <div className="mock-btn mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-bold text-ink">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Consultar por WhatsApp
          </div>
        </div>
      </div>

      <div className="mock-bubble absolute -right-2 bottom-24 w-56 rounded-2xl rounded-br-sm bg-[#dcf8c6] p-3.5 text-[13px] leading-snug text-ink shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7)] sm:-right-10">
        Hola, quiero consultar por la Cabaña Sauce del sáb 10 al lun 12 de enero, para 2 personas.
        Precio estimado US$ 190.
      </div>

      <div className="mock-panel absolute -left-2 bottom-0 w-52 rounded-2xl border border-line bg-ink p-4 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7)] sm:-left-10">
        <p className="flex items-center gap-2 text-xs font-bold text-ember">
          <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
          Tu panel
        </p>
        <p className="mt-2 text-sm font-bold">Consulta nueva guardada</p>
        <p className="text-xs text-mute">Cabaña Sauce · 10 al 12 ene</p>
      </div>
      <figcaption className="sr-only">
        Ejemplo: el huésped elige la Cabaña Sauce del sábado 10 al lunes 12 de enero para 2
        personas, ve un precio estimado de US$ 190 y la consulta le llega al dueño por WhatsApp.
      </figcaption>
    </figure>
  );
}

// Ilustración para la demo de Río Manso, que no tiene foto de portada.
function RiverArt() {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label="Ilustración de la demo Posada Río Manso: atardecer sobre el río"
      className="h-full w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="rm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13235c" />
          <stop offset="0.55" stopColor="#e2683c" />
          <stop offset="1" stopColor="#ffb25e" />
        </linearGradient>
        <linearGradient id="rm-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b3a7a" />
          <stop offset="1" stopColor="#0c1016" />
        </linearGradient>
      </defs>
      <rect width="800" height="300" fill="url(#rm-sky)" />
      <circle cx="560" cy="290" r="70" fill="#ffd29a" />
      <rect y="290" width="800" height="210" fill="url(#rm-water)" />
      <path d="M0 300 Q200 280 400 300 T800 296 V310 H0Z" fill="#0c1016" opacity="0.55" />
      <g fill="#ffd29a" opacity="0.5">
        <rect x="500" y="320" width="120" height="4" rx="2" />
        <rect x="520" y="345" width="80" height="3" rx="1.5" />
        <rect x="535" y="368" width="50" height="3" rx="1.5" />
      </g>
      <path d="M90 300 V250 L140 215 L190 250 V300Z" fill="#0c1016" />
      <rect x="120" y="300" width="140" height="8" fill="#0c1016" />
      <g fill="#0c1016">
        <rect x="150" y="306" width="4" height="40" />
        <rect x="200" y="306" width="4" height="40" />
        <rect x="250" y="306" width="4" height="40" />
      </g>
    </svg>
  );
}

// Formulario: arma el mensaje con los datos de la posada y abre WhatsApp. No guarda nada.
function PosadaContact() {
  const formId = useId();
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [town, setTown] = useState('');
  const [units, setUnits] = useState('');
  const [interest, setInterest] = useState('Web con consultas por WhatsApp');
  const [error, setError] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !place.trim()) {
      setError('Contame tu nombre y cómo se llama tu lugar, así te respondo con algo concreto.');
      return;
    }
    setError('');
    const lines = [
      `¡Hola Stony! Soy ${name.trim()}.`,
      `Lugar: ${place.trim()}`,
      town.trim() ? `Localidad: ${town.trim()}` : '',
      units.trim() ? `Cabañas o habitaciones: ${units.trim()}` : '',
      `Me interesa: ${interest}`,
    ].filter(Boolean);
    track('Lead', { content_name: 'Posadas' });
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const field =
    'w-full rounded-xl border border-line bg-ink-2 px-4 py-3 text-bone placeholder:text-mute/70 transition-colors focus:border-ember focus:outline-none';

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="border-t border-line bg-volt"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <div>
          <h2
            id="contacto-titulo"
            data-reveal="lines"
            className="text-4xl font-extrabold leading-[1.02] md:text-6xl"
          >
            Contame de tu posada.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-bone/85">
            Te respondo yo, en el día. Si preferís ir directo, escribime por WhatsApp.
          </p>
          <a
            href={waLink(WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            data-track="Posadas contacto"
            className="tabular mt-8 inline-flex items-center gap-2 rounded-full bg-bone px-6 py-3.5 font-bold text-ink transition-colors hover:bg-ember"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {SITE.whatsappDisplay}
          </a>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          aria-describedby={error ? `${formId}-error` : undefined}
          className="rounded-2xl bg-ink p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] md:p-8"
        >
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm font-bold">
              Tu nombre
              <input
                className={field}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                placeholder="Cómo te llamo"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Nombre de la posada o las cabañas
              <input
                className={field}
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="Cómo se llama tu lugar"
              />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold">
                Localidad
                <input
                  className={field}
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                  autoComplete="address-level2"
                  placeholder="Dónde queda"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold">
                Cabañas o habitaciones
                <input
                  className={field}
                  value={units}
                  onChange={(e) => setUnits(e.target.value)}
                  inputMode="numeric"
                  placeholder="Cuántas tenés"
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-bold">
              Qué te interesa
              <select
                className={field}
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
              >
                <option>Web con consultas por WhatsApp</option>
                <option>Que me manejes el Instagram y Facebook</option>
                <option>Que me avises cuando esté el panel</option>
                <option>No sé todavía</option>
              </select>
            </label>
            {error && (
              <p id={`${formId}-error`} role="alert" className="text-sm text-ember">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ember px-6 py-3.5 font-bold text-ink transition-colors hover:bg-bone"
            >
              Enviar por WhatsApp
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
