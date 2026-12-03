import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EASE, viewportOnce } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Tags permitidas — o mapa evita recriar componentes a cada render. */
const TAGS = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  article: motion.article,
  figure: motion.figure,
  p: motion.p,
  h2: motion.h2,
  h3: motion.h3,
  span: motion.span,
} as const;

type Tag = keyof typeof TAGS;

type Props = {
  children: ReactNode;
  className?: string;
  /** Atraso em segundos — use para escalonar irmãos manualmente. */
  delay?: number;
  /** Direção de onde o conteúdo entra. */
  from?: 'bottom' | 'left' | 'right' | 'none';
  /** Distância percorrida, em pixels. */
  distance?: number;
  duration?: number;
  as?: Tag;
};

const offsets = {
  bottom: (d: number) => ({ y: d, x: 0 }),
  left: (d: number) => ({ x: -d, y: 0 }),
  right: (d: number) => ({ x: d, y: 0 }),
  none: () => ({ x: 0, y: 0 }),
};

/**
 * Entrada ao entrar na viewport, uma única vez.
 * Com `prefers-reduced-motion`, renderiza estático: o conteúdo
 * nunca depende da animação para ficar visível.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  from = 'bottom',
  distance = 24,
  duration = 0.75,
  as = 'div',
}: Props) {
  const reduced = useReducedMotion();
  const MotionTag = TAGS[as];

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...offsets[from](distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}
