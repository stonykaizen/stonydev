import { MessageCircle } from 'lucide-react';
import { waLink, WA_DEFAULT_MESSAGE } from '../config';

// Botón fijo de WhatsApp, solo en pantallas chicas (en escritorio está en la navegación).
export default function FloatingWhatsApp({ message = WA_DEFAULT_MESSAGE }: { message?: string }) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribime por WhatsApp"
      data-track="Botón flotante"
      className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-ink shadow-[0_12px_30px_-8px_rgba(0,0,0,0.6)] sm:hidden"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
