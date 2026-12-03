import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Nfc as NfcIcon } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { scrollToId } from '@/lib/utils';
import { nfcProducts } from '@/data/content';
import nfcImage from '@/assets/images/nfc-aproximacao.webp';
import lqip from '@/assets/lqip.json';

export function Nfc() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <Section id="nfc" ariaLabel="Tecnologia NFC">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* ─── Imagem ─────────────────────────────────────────── */}
          <div ref={ref} className="relative order-last lg:order-first">
            <Reveal from="left" distance={34}>
              <figure
                className="relative overflow-hidden rounded-[1.75rem]
                           border border-white/8 bg-void"
              >
                <motion.img
                  src={nfcImage}
                  alt="Smartphone aproximando-se de um leitor NFC iluminado em azul, com ícones de tecnologia flutuando acima da mesa."
                  width={1672}
                  height={941}
                  loading="lazy"
                  decoding="async"
                  style={{
                    ...(reduced ? {} : { y }),
                    backgroundImage: `url(${lqip['nfc-aproximacao.webp']})`,
                    backgroundSize: 'cover',
                  }}
                  className="aspect-4/3 w-full scale-[1.1] object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0
                             bg-linear-to-t from-void/70 via-transparent to-transparent"
                />
              </figure>
            </Reveal>

            {/* Selo flutuante — ondas de aproximação */}
            <Reveal
              delay={0.28}
              from="none"
              className="absolute -top-5 left-5 sm:left-8"
            >
              <div
                className="flex items-center gap-3 rounded-full border border-white/10
                           bg-void/80 py-2.5 pr-5 pl-3 backdrop-blur-xl
                           shadow-[0_10px_40px_-16px_rgba(0,0,0,0.9)]"
              >
                <span className="relative grid size-8 place-items-center">
                  {!reduced && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-electric/60"
                      animate={{ scale: [1, 1.9], opacity: [0.75, 0] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                    />
                  )}
                  <NfcIcon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-5 text-electric-200"
                  />
                </span>
                <span className="text-eyebrow font-medium uppercase text-slate-300">
                  Por aproximação
                </span>
              </div>
            </Reveal>
          </div>

          {/* ─── Texto ──────────────────────────────────────────── */}
          <div>
            <Reveal>
              <Eyebrow index="03">Tecnologia NFC</Eyebrow>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-h1 font-bold">
                <span className="text-soft">Uma aproximação.</span>
                <br />
                <span className="text-gradient">Infinitas possibilidades.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-lg text-lead text-slate-400">
                Conecte seu negócio ao mundo digital com soluções inteligentes que
                tornam a experiência dos seus clientes mais prática, moderna e
                interativa.
              </p>
            </Reveal>

            <ul
              className="mt-10 space-y-px overflow-hidden rounded-2xl
                           border border-white/8 bg-white/6"
            >
              {nfcProducts.map((product, i) => (
                <Reveal
                  as="li"
                  key={product.title}
                  delay={0.16 + i * 0.06}
                  distance={16}
                  className="group flex items-start gap-4 bg-void/92 px-5 py-4
                             transition-colors duration-400 hover:bg-surface-2/70"
                >
                  <span
                    className="mt-0.5 grid size-5 shrink-0 place-items-center
                               rounded-full border border-electric/40 bg-electric/10
                               transition-[border-color,background-color,box-shadow] duration-400
                               group-hover:border-electric
                               group-hover:bg-electric/25
                               group-hover:shadow-[0_0_14px_-2px_rgba(37,99,235,0.85)]"
                  >
                    <Check
                      aria-hidden="true"
                      strokeWidth={2.6}
                      className="size-3 text-electric-200"
                    />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-sans text-[0.9375rem] font-medium text-soft">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">
                      {product.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.3}>
              <LinkButton
                href="#contato"
                size="lg"
                arrow
                className="mt-9"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('contato', reduced);
                }}
              >
                Conheça nossos produtos
              </LinkButton>
            </Reveal>
          </div>
        </div>

        {/* ─── Galeria das peças ────────────────────────────────────
            As artes são verticais (4:5) e trazem o próprio título
            gravado, então aparecem inteiras e sem legenda por baixo.
            Em telas estreitas viram uma faixa deslizante com encaixe;
            a partir de `lg` cabem as cinco lado a lado. */}
        <Reveal delay={0.1}>
          <ul
            className="mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto
                       pb-2 max-lg:mask-fade-x lg:grid lg:grid-cols-5
                       lg:overflow-visible"
          >
            {nfcProducts.map((product) => (
              <li
                key={product.title}
                className="w-[68%] shrink-0 snap-start sm:w-[42%] lg:w-auto"
              >
                <figure
                  className="group relative overflow-hidden rounded-2xl
                             border border-white/8 bg-void
                             transition-[transform,border-color,box-shadow] duration-500
                             ease-[cubic-bezier(0.16,1,0.3,1)]
                             hover:-translate-y-1 hover:border-electric/40
                             hover:shadow-[0_22px_60px_-28px_rgba(37,99,235,0.65)]"
                >
                  <img
                    src={product.art}
                    alt={product.alt}
                    width={1000}
                    height={1250}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/5 w-full object-cover transition-transform
                               duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                               group-hover:scale-[1.04]"
                  />
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
