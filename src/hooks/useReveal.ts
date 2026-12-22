import { useEffect } from 'react';

/**
 * Animação de entrada das seções: os elementos ganham a classe `reveal`
 * via JavaScript (sem JS, o conteúdo aparece normalmente) e são revelados
 * quando entram na tela.
 */
export function useReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('.hero-copy, .code-window, .section'),
    );
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    elements.forEach((element) => element.classList.add('reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
