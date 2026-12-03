import type { Variants, Transition } from 'framer-motion';

/** Curva padrão da marca: saída rápida, chegada suave. */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const transition: Transition = {
  duration: 0.75,
  ease: EASE,
};

/** Entrada vertical — o gesto base de todas as seções. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { ...transition, duration: 0.95 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { ...transition, duration: 0.9 } },
};

/** Container que escalona a entrada dos filhos. */
export function stagger(delayChildren = 0.06, staggerChildren = 0.08): Variants {
  return {
    hidden: {},
    show: { transition: { delayChildren, staggerChildren } },
  };
}

/** Configuração de viewport compartilhada: anima uma vez só. */
export const viewportOnce = {
  once: true,
  amount: 0.25,
  margin: '0px 0px -8% 0px',
} as const;
