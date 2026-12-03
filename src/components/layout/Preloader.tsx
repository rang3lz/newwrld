import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import symbol from '@/assets/images/simbolo-lampada.webp';
import { site } from '@/config/site';

const SESSION_KEY = 'nw:preloaded';

/**
 * Abertura da marca: a lâmpada acende, uma barra fina completa o
 * carregamento e a cortina sobe revelando o hero.
 *
 * Regras:
 *  • aparece só na primeira visita da sessão (sessionStorage);
 *  • some assim que a janela termina de carregar, com um piso de
 *    900 ms para a animação não piscar em conexões rápidas;
 *  • `prefers-reduced-motion` ou segunda visita → não renderiza nada.
 */
export function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem(SESSION_KEY) === null;
  });

  useEffect(() => {
    if (!visible) return;

    document.body.dataset.locked = 'true';
    const started = performance.now();
    const MIN = reduced ? 0 : 900;

    let timer: number;
    const finish = () => {
      const elapsed = performance.now() - started;
      timer = window.setTimeout(
        () => {
          sessionStorage.setItem(SESSION_KEY, '1');
          setVisible(false);
        },
        Math.max(0, MIN - elapsed),
      );
    };

    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });

    // Rede lenta ou recurso travado não podem prender o visitante.
    const safety = window.setTimeout(finish, 4000);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(safety);
      window.removeEventListener('load', finish);
      delete document.body.dataset.locked;
    };
  }, [visible, reduced]);

  useEffect(() => {
    if (!visible) delete document.body.dataset.locked;
  }, [visible]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          role="status"
          aria-live="polite"
          aria-label="Carregando o site da NEW WRLD"
          className="fixed inset-0 z-100 flex flex-col items-center justify-center
                     bg-void"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {/* Halo que respira atrás do símbolo */}
          <div
            aria-hidden="true"
            className="absolute size-[32rem] rounded-full opacity-45 blur-[90px]
                       bg-[radial-gradient(circle,rgba(37,99,235,0.55),transparent_68%)]"
          />

          <motion.img
            src={symbol}
            alt=""
            width={420}
            height={661}
            className="ember-pulse relative h-24 w-auto sm:h-28"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
          />

          <motion.p
            className="relative mt-7 text-eyebrow font-medium uppercase text-slate-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            {site.name}
          </motion.p>

          {/* Barra de progresso indeterminada, fina e discreta */}
          <div
            aria-hidden="true"
            className="relative mt-5 h-px w-36 overflow-hidden bg-white/10"
          >
            <motion.div
              className="h-full w-1/3 bg-linear-to-r from-transparent via-electric-300 to-transparent"
              animate={{ x: ['-120%', '340%'] }}
              transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
