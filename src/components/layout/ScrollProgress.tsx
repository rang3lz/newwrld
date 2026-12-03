import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Fio luminoso no topo da janela indicando o avanço na página.
 * Usa `scaleX` com origem à esquerda — propriedade composta, sem
 * recalcular layout a cada frame de rolagem.
 */
export function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduced ? scrollYProgress : scaleX }}
      className="fixed inset-x-0 top-0 z-90 h-0.5 origin-left
                 bg-linear-to-r from-electric-700 via-electric to-electric-200
                 shadow-[0_0_14px_rgba(37,99,235,0.85)]"
    />
  );
}
