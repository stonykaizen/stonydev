import { Plus } from 'lucide-react';
import { Faq } from '../types';

// Preguntas frecuentes con <details> nativo (teclado y lectores de pantalla sin JS)
// y su JSON-LD FAQPage para resultados enriquecidos.
export default function FaqList({
  faqs,
  title = 'Preguntas frecuentes',
}: {
  faqs: Faq[];
  title?: string;
}) {
  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });

  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.6fr] md:px-8 md:py-28">
        <h2
          id="preguntas-titulo"
          data-reveal="lines"
          className="text-3xl font-extrabold leading-[1.05] md:text-5xl"
        >
          {title}
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex items-center justify-between gap-6 py-6 text-lg font-bold">
                {f.q}
                <Plus
                  className="faq-plus h-5 w-5 shrink-0 text-ember transition-transform duration-300"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-[65ch] pb-6 leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
    </section>
  );
}
