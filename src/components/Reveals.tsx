import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { prefersReducedMotion } from '../config';

// Revelados al bajar, para toda la página:
// - Títulos con data-reveal="lines": cada línea sube desde abajo de su máscara.
// - Elementos con data-reveal="up": suben un poco y aparecen.
// - Grupos con data-reveal="stagger": sus hijos entran uno tras otro.
// Se monta una vez por página, después de que el contenido existe.
export default function Reveals() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;

    gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }),
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el) => {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
      gsap.from(el.children, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.07,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });
  });
  return null;
}
