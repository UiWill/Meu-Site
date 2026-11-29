/** Tempos e curvas de animação — espelham src/styles/tokens.css. */
export const motion = {
  ease: 'expo.out',
  easeInOut: 'power4.inOut',
  easeSoft: 'power3.out',
  fast: 0.25,
  base: 0.6,
  slow: 1.1,
  reveal: 1.25,
  stagger: 0.08,
} as const;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Dispositivos com mouse preciso (cursor personalizado e hovers ricos). */
export const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
