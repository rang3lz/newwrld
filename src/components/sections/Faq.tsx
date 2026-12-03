import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { EASE } from '@/lib/motion';
import { cn, scrollToId } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { faq } from '@/data/content';

export function Faq() {
  // Acordeão de item único: abrir uma resposta fecha a anterior,
  // mantendo a lista navegável sem rolagem interminável.
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <Section id="faq" ariaLabel="Perguntas frequentes">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ─── Cabeçalho fixo na coluna lateral ───────────────── */}
          <header className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow index="08">Perguntas frequentes</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-h1 font-bold text-soft">
                Dúvidas <span className="text-gradient">respondidas.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-slate-400">
                Não encontrou o que procurava? Fale com a gente — respondemos com
                clareza sobre escopo, etapas e condições do seu caso.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <LinkButton
                href="#contato"
                variant="secondary"
                arrow
                className="mt-7"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('contato', reduced);
                }}
              >
                Falar com a NEW WRLD
              </LinkButton>
            </Reveal>
          </header>

          {/* ─── Lista ──────────────────────────────────────────── */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-white/8 border-y border-white/8">
              {faq.map((item, i) => {
                const isOpen = open === i;
                return (
                  <Reveal
                    as="li"
                    key={item.question}
                    delay={Math.min(i * 0.05, 0.28)}
                    distance={14}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-button-${i}`}
                        className="group flex w-full items-start gap-5 py-6 text-left"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 font-display text-xs font-semibold tabular-nums',
                            'transition-colors duration-400',
                            isOpen
                              ? 'text-electric-300'
                              : 'text-slate-600 group-hover:text-slate-400',
                          )}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>

                        <span
                          className={cn(
                            'flex-1 font-display text-[1.0625rem] font-semibold leading-snug',
                            'transition-colors duration-400 sm:text-lg',
                            isOpen
                              ? 'text-white'
                              : 'text-slate-300 group-hover:text-white',
                          )}
                        >
                          {item.question}
                        </span>

                        {/* Cruz que vira menos */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 grid size-7 shrink-0 place-items-center rounded-full',
                            'border transition-all duration-400',
                            'ease-[cubic-bezier(0.16,1,0.3,1)]',
                            isOpen
                              ? 'rotate-135 border-electric/60 bg-electric/15 text-electric-200'
                              : 'border-white/12 text-slate-400 group-hover:border-white/28 group-hover:text-white',
                          )}
                        >
                          <Plus className="size-3.5" strokeWidth={2} />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="panel"
                          id={`faq-panel-${i}`}
                          role="region"
                          aria-labelledby={`faq-button-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: { duration: 0.42, ease: EASE },
                            opacity: { duration: 0.28 },
                          }}
                          className="overflow-hidden"
                        >
                          <p
                            className="max-w-2xl pb-7 pl-10 pr-12 text-[0.9375rem]
                                       leading-relaxed text-slate-400"
                          >
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
