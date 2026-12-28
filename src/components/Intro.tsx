import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { prefersReducedMotion } from '../config';

// Telón de entrada de la home: la marca aparece letra por letra y el telón
// sube con una curva, destapando el video. Solo la primera vez por visita y
// dura poco más de un segundo; con movimiento reducido no aparece.
const KEY = 'sd-intro';

export function introWillPlay(): boolean {
  if (typeof window === 'undefined' || prefersReducedMotion()) return false;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

export const INTRO_SECONDS = 1.35;

export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [show] = useState(introWillPlay);

  useGSAP(
    () => {
      if (!show) return;
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* sin almacenamiento: igual se muestra una vez */
      }
      document.documentElement.style.overflow = 'hidden';
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = '';
          root.current?.remove();
        },
      });
      tl.from('.intro-char', { yPercent: 120, duration: 0.6, stagger: 0.035, ease: 'expo.out' })
        .from('.intro-line', { scaleX: 0, duration: 0.5, ease: 'expo.inOut' }, '-=0.45')
        .to('.intro-word', { yPercent: -120, duration: 0.45, ease: 'expo.in' }, '+=0.05')
        .to(root.current, { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, '-=0.2')
        .to(
          '.intro-curve',
          { attr: { d: 'M0 0 H100 V0 Q50 0 0 0 Z' }, duration: 0.7, ease: 'expo.inOut' },
          '<'
        );
    },
    { scope: root }
  );

  if (!show) return null;
  const word = 'StonyDev';
  return (
    <div ref={root} aria-hidden="true" className="fixed inset-0 z-[100] bg-volt">
      <div className="flex h-full flex-col items-center justify-center">
        <div className="intro-word overflow-hidden">
          <span className="block text-[clamp(3rem,12vw,9rem)] font-extrabold leading-none tracking-[-0.05em] text-bone">
            {word.split('').map((c, i) => (
              <span key={i} className="intro-char inline-block">
                {c}
              </span>
            ))}
          </span>
        </div>
        <span className="intro-line mt-6 block h-px w-40 origin-left bg-bone/60" />
      </div>
      <svg
        className="absolute top-full left-0 h-[12vh] w-full text-volt"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <path className="intro-curve" d="M0 0 H100 V0 Q50 10 0 0 Z" fill="currentColor" />
      </svg>
    </div>
  );
}
