import { ArrowUpRight } from 'lucide-react';
import { DEMOS } from '../data';

// Conceptos de ejemplo con demo en vivo (no son clientes reales: se aclara en cada tarjeta).
export default function Demos() {
  return (
    <section id="demos" aria-labelledby="demos-titulo" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2
            id="demos-titulo"
            data-reveal="lines"
            className="max-w-2xl text-3xl font-extrabold leading-[1.05] md:text-5xl"
          >
            Probá cómo se siente antes de pedirlo.
          </h2>
          <p className="max-w-sm text-mute">
            Demos funcionando, armadas para rubros concretos. Son conceptos de ejemplo, no clientes.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DEMOS.map((d, i) => (
            <li key={d.id} className={i === 0 ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''}>
              <a
                href={d.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-mute"
              >
                <div
                  className={`overflow-hidden ${i === 0 ? 'aspect-[16/10] lg:aspect-auto lg:h-[calc(100%-6.5rem)]' : 'aspect-[16/10]'}`}
                >
                  <img
                    src={d.image}
                    alt={`Vista de la demo ${d.title}`}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={500}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-bold text-ember">Concepto · Demo en vivo</p>
                    <h3 className="mt-1 text-lg font-bold">{d.title}</h3>
                    <p className="text-sm text-mute">{d.niche}</p>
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
  );
}
