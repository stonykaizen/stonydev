// Parte un texto en palabras envueltas en máscaras, para animarlas con GSAP
// (cada palabra sube desde abajo de su propia línea). El texto completo queda
// en un span sr-only para lectores de pantalla.
export default function SplitWords({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ');
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
        >
          <span className="split-word inline-block will-change-transform">{word}</span>
          {i < words.length - 1 ? '\u00a0' : null}
        </span>
      ))}
    </span>
  );
}
