import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AMBIENT_AUDIO } from '../lib/media';

// Sonido de ambiente opcional. Nunca arranca solo: solo suena si la persona
// toca el botón, y se apaga con el mismo botón.
export default function SoundToggle() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => () => audio.current?.pause(), []);

  const toggle = () => {
    if (!audio.current) {
      audio.current = new Audio(AMBIENT_AUDIO);
      audio.current.loop = true;
      audio.current.volume = 0.35;
    }
    if (on) {
      audio.current.pause();
      setOn(false);
    } else {
      audio.current
        .play()
        .then(() => setOn(true))
        .catch(() => setOn(false));
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-line bg-ink/80 px-4 py-2.5 text-sm text-bone backdrop-blur-md transition-colors hover:border-ember hover:text-ember"
    >
      {on ? (
        <Volume2 className="h-4 w-4" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4" aria-hidden="true" />
      )}
      <span className="sound-bars" data-on={on} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="hidden sm:inline">{on ? 'Apagar sonido' : 'Activar sonido'}</span>
      <span className="sr-only sm:hidden">{on ? 'Apagar sonido' : 'Activar sonido'}</span>
    </button>
  );
}
