import { useId, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SITE, waLink } from '../config';
import { track } from '../lib/pixel';

// Formulario de las páginas por rubro: arma el mensaje con los datos del negocio y
// abre WhatsApp. No guarda nada. `source` dice desde qué página vino (para medir).
export default function NicheContact({
  title,
  source,
  waMessage,
  placeLabel,
  unitsLabel,
  interests,
}: {
  title: string;
  source: string;
  waMessage: string;
  placeLabel: string;
  unitsLabel: string;
  interests: string[];
}) {
  const formId = useId();
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [town, setTown] = useState('');
  const [units, setUnits] = useState('');
  const [interest, setInterest] = useState(interests[0] ?? '');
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
      units.trim() ? `${unitsLabel}: ${units.trim()}` : '',
      interest ? `Me interesa: ${interest}` : '',
      `(Desde la página ${source})`,
    ].filter(Boolean);
    track('Lead', { content_name: source });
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
            {title}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-bone/85">
            Te respondo yo, en el día. Si preferís ir directo, escribime por WhatsApp.
          </p>
          <a
            href={waLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            data-track={`${source} contacto`}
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
              {placeLabel}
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
                {unitsLabel}
                <input
                  className={field}
                  value={units}
                  onChange={(e) => setUnits(e.target.value)}
                  inputMode="numeric"
                  placeholder="Cuántas tenés"
                />
              </label>
            </div>
            {interests.length > 1 && (
              <label className="grid gap-2 text-sm font-bold">
                Qué te interesa
                <select
                  className={field}
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                >
                  {interests.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </label>
            )}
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
