// Marca: una piedra (forma irregular) y el nombre. SVG propio, sin depender de imágenes.
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path
          d="M6.5 19.8c-1.6-4.4.4-9.6 4.6-11.9 3.4-1.9 7.9-2.1 11.3-.2 3.6 2 5.4 6.2 4.4 10.1-.9 3.6-4 6.6-7.8 7.4-4.9 1-10.9-.8-12.5-5.4z"
          fill="var(--color-volt)"
        />
        <path
          d="M12 12.6c1.8-1.3 4.3-1.6 6.3-.7"
          stroke="var(--color-ember)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span className="text-lg font-extrabold tracking-[-0.03em]">StonyDev</span>
    </span>
  );
}
