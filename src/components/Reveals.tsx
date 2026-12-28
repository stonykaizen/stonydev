import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../config';

// Revelados al bajar, para toda la página:
// - Títulos con data-reveal="lines": cada línea sube desde abajo de su máscara.
// - Elementos con data-reveal="up": suben un poco y aparecen.
// - Grupos con data-reveal="stagger": sus hijos entran uno tras otro.
// Se monta una vez por página, después de que el contenido existe.
// Los títulos se cortan en líneas recién cuando la tipografía terminó de cargar.
// Si se vuelven a cortar después (por ejemplo al girar el celular), un título que
// ya entró no se esconde ni se anima de nuevo: queda quieto.
export default function Reveals() {
  useGSAP((_ctx, contextSafe) => {
    if (prefersReducedMotion()) return;

    const splitLines = contextSafe!(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        let shown = false;
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) => {
            if (shown) return;
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.08,
              ease: 'expo.out',
              onComplete: () => {
                shown = true;
              },
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            });
          },
        });
      });
      ScrollTrigger.refresh();
    });
    if (document.fonts?.status === 'loaded') splitLines();
    else document.fonts.ready.then(splitLines);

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
