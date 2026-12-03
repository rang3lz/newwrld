import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';
import { scrollToId } from '@/lib/utils';
import heroImage from '@/assets/images/hero-lampada-holografica.webp';
import lqip from '@/assets/lqip.json';

const PILLARS = [
  'Inovação',
  'Criatividade',
  'Tecnologia',
  'Estratégia',
  'Transformação',
  'Resultados',
];

export function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax contido: a imagem acompanha a rolagem a ~85% da
  // velocidade da página e escurece conforme a seção sai de cena.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Bem-vindo ao novo mundo"
      className="relative isolate flex min-h-dvh items-center overflow-hidden"
    >
      {/* ═══ Camada 1 · imagem de cena ═══════════════════════════ */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { y: imageY, scale: imageScale }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={heroImage}
          alt=""
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="async"
          style={{
            backgroundImage: `url(${lqip['hero-lampada-holografica.webp']})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          className="size-full object-cover object-[72%_center] md:object-[62%_center]"
        />
      </motion.div>

      {/* ═══ Camada 2 · véus de legibilidade ═════════════════════
          Três gradientes somados: um lateral que abre espaço para o
          texto, um inferior que costura com a próxima seção e um
          véu geral que rebaixa o brilho da cena.               */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-void/45 md:bg-void/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
                   bg-linear-to-r from-void via-void/88 to-void/10
                   sm:via-void/78 sm:to-transparent
                   md:from-void md:via-void/62 md:to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-56
                   bg-linear-to-t from-void via-void/75 to-transparent"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 noise" />

      {/* ═══ Camada 3 · conteúdo ═════════════════════════════════ */}
      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative w-full pt-28 pb-32 sm:pt-32"
      >
        <Container>
          <div className="max-w-[40rem] lg:max-w-[46rem]">
            {/* Sobrelinha */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1
                         text-eyebrow font-medium uppercase text-slate-300/90"
            >
              {['Tecnologia', 'Estratégia', 'Inovação'].map((word, i) => (
                <span key={word} className="flex items-center gap-3">
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-electric-400
                                 shadow-[0_0_8px_rgba(79,133,245,0.9)]"
                    />
                  )}
                  {word}
                </span>
              ))}
            </motion.p>

            {/* Título */}
            <h1 className="mt-6 font-display text-display font-extrabold">
              <motion.span
                className="block text-metal"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.18, ease: EASE }}
              >
                Bem-vindo ao
              </motion.span>
              <motion.span
                className="block text-gradient animate-gradient-pan
                           [background-image:linear-gradient(100deg,#e8f0ff,#7da8ff_22%,#2563eb_48%,#7da8ff_72%,#e8f0ff)]"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.3, ease: EASE }}
              >
                novo mundo.
              </motion.span>
            </h1>

            {/* Subtítulo */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.46, ease: EASE }}
              className="mt-7 max-w-[34rem] text-lead text-slate-300/90"
            >
              Transformamos ideias em soluções digitais e conectamos negócios ao
              futuro através da tecnologia, criatividade e estratégia.
            </motion.p>

            {/* Ações */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.58, ease: EASE }}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <LinkButton
                href="#contato"
                size="lg"
                arrow
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('contato', reduced);
                }}
              >
                Transforme seu negócio
              </LinkButton>
              <LinkButton
                href="#solucoes"
                size="lg"
                variant="secondary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('solucoes', reduced);
                }}
              >
                Conheça nossas soluções
              </LinkButton>
            </motion.div>
          </div>
        </Container>
      </motion.div>

      {/* ═══ Camada 4 · rodapé do hero ═══════════════════════════ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.95 }}
        className="absolute inset-x-0 bottom-0 z-10"
      >
        <div aria-hidden="true" className="hairline opacity-50" />
        <Container className="flex items-center justify-between gap-6 py-4">
          {/* Marca d'água dos pilares, em rolagem contínua */}
          <div className="mask-fade-x relative flex-1 overflow-hidden">
            {/* `leading-normal` é necessário: com line-height 1 os
                acentos de caixa alta (É, Ã) são cortados pelo overflow. */}
            <ul
              className="animate-marquee flex w-max items-center gap-8
                         py-0.5 text-eyebrow font-medium uppercase leading-normal
                         text-slate-500 motion-reduce:animate-none"
            >
              {[...PILLARS, ...PILLARS].map((pillar, i) => (
                <li key={`${pillar}-${i}`} className="flex items-center gap-8">
                  <span aria-hidden={i >= PILLARS.length}>{pillar}</span>
                  <span
                    aria-hidden="true"
                    className="size-0.5 rounded-full bg-electric-500/80"
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Indicação de rolagem */}
          <button
            type="button"
            onClick={() => scrollToId('sobre', reduced)}
            className="group hidden shrink-0 items-center gap-3 text-eyebrow
                       font-medium uppercase text-slate-500 transition-colors
                       hover:text-slate-200 sm:flex"
          >
            Role para explorar
            <span
              aria-hidden="true"
              className="relative block h-8 w-px overflow-hidden bg-white/12"
            >
              <span
                className="animate-line-travel absolute inset-x-0 top-0 block h-3
                           bg-linear-to-b from-transparent via-electric-300 to-transparent"
              />
            </span>
          </button>
        </Container>
      </motion.div>
    </section>
  );
}
