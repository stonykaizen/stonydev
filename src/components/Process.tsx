// Cómo trabajo: tres pasos en orden (acá la numeración sí dice algo).
const STEPS = [
  {
    title: 'Charlamos',
    text: 'Me contás qué necesitás por WhatsApp. Te hago las preguntas justas, sin formularios eternos.',
  },
  {
    title: 'Te paso precio y fecha',
    text: 'Una propuesta corta con lo que incluye, el precio cerrado y cuándo lo entrego.',
  },
  {
    title: 'Hago, revisás y sale',
    text: 'Te muestro avances, ajustamos lo que haga falta y lo publico. Después sigo a mano.',
  },
];

export default function Process() {
  return (
    <section id="proceso" aria-labelledby="proceso-titulo" className="border-t border-line">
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
          className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3"
        >
          {STEPS.map((step, i) => (
            <li key={step.title} className="bg-ink p-7 md:p-9">
              <span className="tabular text-sm font-bold text-ember">Paso {i + 1}</span>
              <h3 className="mt-3 text-2xl font-bold">{step.title}</h3>
              <p className="mt-3 max-w-[38ch] leading-relaxed text-mute">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
