import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { EASE } from '@/lib/motion';
import { LinkButton } from '@/components/ui/Button';
import { scrollToId } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Project } from '@/data/projects';
import { ProjectMockup } from './ProjectMockup';

type Props = {
  project: Project | null;
  onClose: () => void;
};

/**
 * Detalhe do projeto em modal.
 *
 * Acessibilidade: `role="dialog"` modal, foco levado ao painel na
 * abertura e devolvido ao gatilho no fechamento, Esc fecha, Tab fica
 * preso dentro do painel e a rolagem do corpo é travada.
 */
export function ProjectDialog({ project, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const open = project !== null;

  useEffect(() => {
    if (!open) return;

    previousFocus.current = document.activeElement as HTMLElement;
    document.body.dataset.locked = 'true';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => panelRef.current?.focus(), 60);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
      delete document.body.dataset.locked;
      previousFocus.current?.focus();
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-95 grid place-items-center p-4 sm:p-6">
          <motion.div
            className="absolute inset-0 bg-black/72 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            tabIndex={-1}
            className="relative flex max-h-[88dvh] w-full max-w-3xl flex-col
                       overflow-hidden rounded-[1.5rem] border border-white/10
                       bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,1)]
                       outline-none"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.42, ease: EASE }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do projeto"
              className="absolute right-4 top-4 z-20 grid size-9 place-items-center
                         rounded-full border border-white/12 bg-void/70
                         text-slate-300 backdrop-blur-md transition-colors
                         hover:border-white/25 hover:text-white"
            >
              <X aria-hidden="true" className="size-4" />
            </button>

            {/* A rolagem fica nesta camada, e não no painel, para que o
                botão de fechar continue visível ao descer o conteúdo. */}
            <div className="overflow-y-auto">
              {/* Capa mais larga que a do card: os mockups têm tamanho
                  fixo, então um quadro 16:9 aqui sobraria de altura. */}
              <div className="group relative aspect-21/9 overflow-hidden border-b border-white/8">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.alt ?? ''}
                    width={1000}
                    height={688}
                    decoding="async"
                    className="size-full object-cover"
                  />
                ) : (
                  <ProjectMockup project={project} />
                )}
              </div>

              <div className="p-7 sm:p-9">
                <p className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-electric-400">
                  {project.category}
                </p>
                <h2
                  id="project-dialog-title"
                  className="mt-3 font-display text-h2 font-bold text-soft"
                >
                  {project.name}
                </h2>
                <p className="mt-5 text-[0.9375rem] leading-relaxed text-slate-400">
                  {project.summary}
                </p>

                <h3 className="mt-8 text-eyebrow font-medium uppercase text-slate-500">
                  Disciplinas aplicadas
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.scope.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03]
                               px-3.5 py-1.5 text-[0.8125rem] text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                {project.concept && (
                  <p
                    className="mt-8 flex gap-3 rounded-xl border border-amber-300/18
                             bg-amber-200/[0.045] p-4 text-[0.8125rem]
                             leading-relaxed text-amber-100/70"
                  >
                    <Info
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-amber-200/80"
                    />
                    <span>
                      Peça conceitual produzida pela NEW WRLD para demonstração de
                      linguagem visual e escopo. Não corresponde a um cliente,
                      contrato ou resultado real.
                    </span>
                  </p>
                )}

                <LinkButton
                  href="#contato"
                  size="lg"
                  arrow
                  className="mt-8 w-full sm:w-auto"
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    window.setTimeout(() => scrollToId('contato', reduced), 220);
                  }}
                >
                  Quero algo assim para meu negócio
                </LinkButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
