import Logo from './Logo';
import { MODULES } from '../modules';
import { SITE, waLink, WA_DEFAULT_MESSAGE } from '../config';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
            Estudio de soluciones digitales en Uruguay. Una sola persona de punta a punta: software,
            web, marca, redes y publicidad.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-bone">Servicios</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {MODULES.map((m) => (
              <li key={m.slug}>
                <a href={`/${m.slug}/`} className="text-mute transition-colors hover:text-bone">
                  {m.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold text-bone">Contacto</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={waLink(WA_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                data-track="Pie de página"
                className="tabular text-mute transition-colors hover:text-bone"
              >
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="text-mute transition-colors hover:text-bone"
              >
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-line px-5 py-6 text-xs text-mute md:flex-row md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} StonyDev · Uruguay</p>
        {SITE.metaPixelId && (
          <p>Este sitio usa el píxel de Meta para medir visitas y consultas de los anuncios.</p>
        )}
      </div>
    </footer>
  );
}
