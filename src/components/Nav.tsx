import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { MODULES } from '../modules';
import { ModuleSlug } from '../types';
import { waLink, WA_DEFAULT_MESSAGE } from '../config';

// Navegación común. En las páginas de servicio marca el servicio actual.
export default function Nav({ current }: { current?: ModuleSlug }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-ink/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8"
      >
        <a href="/" aria-label="StonyDev, inicio">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {MODULES.map((m) => (
            <li key={m.slug}>
              <a
                href={`/${m.slug}/`}
                aria-current={current === m.slug ? 'page' : undefined}
                className={`rounded-full px-3 py-2 text-sm transition-colors hover:text-bone ${
                  current === m.slug ? 'text-ember' : 'text-mute'
                }`}
              >
                {m.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={waLink(WA_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            data-track="Navegación"
            className="hidden items-center gap-1.5 rounded-full bg-bone px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-ember sm:inline-flex"
          >
            Escribime
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-bone lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-movil" className="border-t border-line px-5 pb-6 lg:hidden">
          <ul className="divide-y divide-line">
            {MODULES.map((m) => (
              <li key={m.slug}>
                <a
                  href={`/${m.slug}/`}
                  aria-current={current === m.slug ? 'page' : undefined}
                  className="flex items-center justify-between py-4 text-xl font-bold tracking-[-0.03em]"
                >
                  {m.name}
                  <ArrowUpRight className="h-5 w-5 text-mute" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={waLink(WA_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            data-track="Menú móvil"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-bone py-3 font-bold text-ink"
          >
            Escribime por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
