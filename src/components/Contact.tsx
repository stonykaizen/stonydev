import { useId, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { MODULES } from '../modules';
import { ModuleSlug } from '../types';
import { SITE, waLink } from '../config';
import { track } from '../lib/pixel';

// Formulario corto: arma el mensaje y abre WhatsApp. No guarda datos en ningún servidor.
export default function Contact({ preset }: { preset?: ModuleSlug }) {
  const formId = useId();
  const [name, setName] = useState('');
  const [service, setService] = useState<string>(preset ?? '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Contame tu nombre y qué necesitás, así te respondo con algo concreto.');
      return;
    }
    setError('');
    const label = MODULES.find((m) => m.slug === service)?.name ?? 'No sé todavía';
    const text = `¡Hola Stony! Soy ${name.trim()}.\nServicio: ${label}\n\n${message.trim()}`;
    track('Lead', { content_name: label });
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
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
            Contame qué necesitás.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-bone/85">
            Te respondo yo, en el día. Si preferís ir directo, escribime por WhatsApp.
          </p>
          <a
            href={waLink('¡Hola Stony! Vi tu web y quiero consultarte por un proyecto.')}
            target="_blank"
            rel="noopener noreferrer"
            data-track="Contacto"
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
              Qué servicio te interesa
              <select
                className={field}
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="">No sé todavía</option>
                {MODULES.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Contame un poco
              <textarea
                className={`${field} min-h-32 resize-y`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Qué hace tu negocio y qué te gustaría resolver"
              />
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
