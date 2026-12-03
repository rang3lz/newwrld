import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { method } from '@/data/content';

export function Method() {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLOListElement>(null);

  // A linha azul se preenche conforme a lista atravessa a tela.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 55%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <Section id="metodo" ariaLabel="Nosso método de trabalho">
      <Container>
        <header className="max-w-2xl">
          <Reveal>
            <Eyebrow index="04">Nosso método</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-h1 font-bold text-soft">
              Da primeira ideia à{' '}
              <span className="text-gradient">transformação.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-lead text-slate-400">
              Cinco etapas que se repetem em todo projeto — do primeiro diagnóstico
              ao ciclo seguinte de melhorias.
            </p>
          </Reveal>
        </header>

        <div className="relative mt-16 lg:mt-20">
          {/* ── Trilho ──────────────────────────────────────────── */}
          <div
            aria-hidden="true"
            className="absolute left-[1.4375rem] top-2 bottom-2 w-px bg-white/8
                       lg:left-1/2 lg:-translate-x-1/2"
          >
            <motion.div
              className="h-full w-full origin-top
                         bg-linear-to-b from-electric-300 via-electric to-electric-800
                         shadow-[0_0_16px_rgba(37,99,235,0.8)]"
              style={reduced ? { scaleY: 1 } : { scaleY }}
            />
          </div>

          <ol ref={trackRef} className="space-y-10 lg:space-y-0">
            {method.map((step, i) => {
              const isRight = i % 2 === 1;
              return (
                <li
                  key={step.number}
                  className="relative grid grid-cols-[3rem_1fr] gap-x-2
                             lg:grid-cols-2 lg:gap-x-16"
                >
                  {/* Marcador sobre o trilho */}
                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-1 flex size-12 items-start justify-center
                               lg:absolute lg:left-1/2 lg:top-8 lg:mt-0
                               lg:-translate-x-1/2 lg:items-center"
                  >
                    <span
                      className="grid size-3.5 place-items-center rounded-full
                                 border border-electric/60 bg-void"
                    >
                      <span
                        className="size-1.5 rounded-full bg-electric-200
                                   shadow-[0_0_12px_rgba(125,168,255,1)]"
                      />
                    </span>
                  </span>

                  {/* Cartão da etapa, alternando de lado no desktop */}
                  <Reveal
                    from={isRight ? 'right' : 'left'}
                    distance={30}
                    delay={0.06}
                    className={
                      isRight
                        ? 'lg:col-start-2 lg:py-10 lg:pl-4'
                        : 'lg:col-start-1 lg:py-10 lg:pr-4 lg:text-right'
                    }
                  >
                    <div
                      className="group relative overflow-hidden rounded-card
                                 border border-white/8 bg-white/[0.022] p-6 sm:p-7
                                 transition-[border-color,background-color,box-shadow,transform]
                                 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                                 hover:-translate-y-1 hover:border-electric/35
                                 hover:bg-white/[0.04]
                                 hover:shadow-[0_22px_60px_-30px_rgba(37,99,235,0.6)]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-0
                                   transition-opacity duration-500 group-hover:opacity-100
                                   bg-[radial-gradient(90%_80%_at_50%_0%,rgba(37,99,235,0.14),transparent_65%)]"
                      />

                      <div
                        className={
                          isRight
                            ? 'relative flex items-center gap-4'
                            : 'relative flex items-center gap-4 lg:flex-row-reverse'
                        }
                      >
                        <span
                          className="font-display text-3xl font-extrabold leading-none
                                     text-transparent transition-all duration-500
                                     [-webkit-text-stroke:1px_rgba(125,168,255,0.45)]
                                     group-hover:[-webkit-text-stroke:1px_rgba(125,168,255,0.9)]"
                        >
                          {step.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-linear-to-r from-electric/40 to-transparent
                                     lg:bg-linear-to-l"
                        />
                        <step.icon
                          aria-hidden="true"
                          strokeWidth={1.4}
                          className="size-5 shrink-0 text-electric-400 transition-[color,filter]
                                     duration-500 group-hover:text-electric-200
                                     group-hover:[filter:drop-shadow(0_0_10px_rgba(79,133,245,0.8))]"
                        />
                      </div>

                      <h3 className="relative mt-5 font-display text-h3 font-semibold text-soft">
                        {step.title}
                      </h3>
                      <p className="relative mt-2.5 text-[0.9375rem] leading-relaxed text-slate-500">
                        {step.description}
                      </p>

                      <ul
                        className={
                          isRight
                            ? 'relative mt-5 flex flex-wrap gap-2'
                            : 'relative mt-5 flex flex-wrap gap-2 lg:justify-end'
                        }
                      >
                        {step.outputs.map((output) => (
                          <li
                            key={output}
                            className="rounded-full border border-white/8 bg-white/[0.03]
                                       px-2.5 py-1 text-[0.6875rem] font-medium
                                       uppercase tracking-wider text-slate-500"
                          >
                            {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
