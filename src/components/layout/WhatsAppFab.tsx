import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { contact, whatsappLink } from '@/config/site';
import { scrollToId } from '@/lib/utils';

/** Glifo oficial do WhatsApp (Lucide não traz a marca). */
function WhatsAppGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.57-.35Z" />
      <path
        fillRule="evenodd"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.84c2.16 0 4.19.84 5.72 2.37a8.03 8.03 0 0 1 2.37 5.71c0 4.46-3.63 8.08-8.09 8.08a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.02 8.02 0 0 1-1.23-4.28c0-4.45 3.63-8.07 8.09-8.07Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/**
 * Botão flutuante de contato.
 *
 * Sem número configurado em `contact.whatsapp`, o botão não some:
 * ele passa a levar ao formulário de contato, para que o visitante
 * nunca encontre uma ação sem destino — e para que nenhum número
 * de telefone seja inventado.
 */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const href = whatsappLink();
  const configured = Boolean(href);

  // Aparece depois do hero, para não disputar com as ações principais.
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.65);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const label = configured
    ? `Conversar com a NEW WRLD no WhatsApp`
    : 'Ir para o formulário de contato';

  const content = (
    <>
      {/* Pulso de atenção, discreto e sem repetição agressiva */}
      {!reduced && configured && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-emerald-400/30"
          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
        />
      )}

      <span
        className={
          'relative grid size-14 place-items-center rounded-full ' +
          'transition-[transform,box-shadow] duration-400 ' +
          'ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ' +
          (configured
            ? 'bg-[#1FAD54] text-white shadow-[0_12px_34px_-10px_rgba(31,173,84,0.85)]'
            : 'bg-electric text-white shadow-[0_12px_34px_-10px_rgba(37,99,235,0.9)]')
        }
      >
        <WhatsAppGlyph className="size-7" />
      </span>

      {/* Rótulo que desliza para fora no hover (desktop) */}
      <span
        className="pointer-events-none absolute right-16 hidden max-w-0 overflow-hidden
                   whitespace-nowrap rounded-full border border-white/10 bg-void/90
                   py-2.5 text-sm text-soft opacity-0 backdrop-blur-xl
                   transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
                   group-hover:max-w-xs group-hover:px-4 group-hover:opacity-100
                   lg:block"
      >
        Fale com a gente
      </span>
    </>
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="no-print fixed bottom-5 right-5 z-85 sm:bottom-7 sm:right-7"
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 16 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {configured ? (
            <a
              href={href!}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={contact.whatsappMessage}
              className="group relative flex items-center"
            >
              {content}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => scrollToId('contato', reduced)}
              aria-label={label}
              className="group relative flex items-center"
            >
              {content}
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
