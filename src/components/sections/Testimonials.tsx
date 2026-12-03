import { Quote, Star, UserRound } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { features } from '@/config/site';

/**
 * ⚠️  DEPOIMENTOS — SEÇÃO EM MODO DEMONSTRAÇÃO
 *
 *  Enquanto `features.testimonialsPublished` for `false`, esta seção
 *  mostra apenas a ESTRUTURA pronta para receber depoimentos reais:
 *  campos vazios, rótulo explícito de demonstração e nenhum texto
 *  atribuído a pessoas ou empresas. Nenhuma avaliação fictícia é
 *  publicada como se fosse verdadeira.
 *
 *  Para publicar depoimentos reais:
 *   1. preencha o array `testimonials` abaixo com depoimentos
 *      efetivamente coletados e autorizados por escrito;
 *   2. mude `features.testimonialsPublished` para `true` em
 *      src/config/site.ts.
 *
 *  Para remover a seção do site, mude `features.showTestimonialsSection`
 *  para `false`.
 */

export type Testimonial = {
  name: string;
  company: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  /** Caminho da foto em src/assets/images, ou omita. */
  photo?: string;
};

/** Vazio por decisão editorial. Veja o comentário acima. */
export const testimonials: Testimonial[] = [];

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`Avaliação ${rating} de 5 estrelas`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={
            i <= rating
              ? 'size-3.5 fill-electric-300 text-electric-300'
              : 'size-3.5 text-white/12'
          }
        />
      ))}
    </div>
  );
}

/** Molde vazio — mostra onde cada informação vai entrar. */
function PlaceholderCard({ index }: { index: number }) {
  return (
    <Reveal
      as="li"
      delay={index * 0.08}
      className="relative flex flex-col rounded-card border border-dashed
                 border-white/12 bg-white/[0.015] p-7"
    >
      <Quote aria-hidden="true" className="size-7 text-white/8" strokeWidth={1.4} />

      <div aria-hidden="true" className="mt-6 space-y-2.5">
        <div className="h-2.5 w-full rounded-full bg-white/6" />
        <div className="h-2.5 w-[92%] rounded-full bg-white/6" />
        <div className="h-2.5 w-[70%] rounded-full bg-white/6" />
      </div>

      <div className="mt-7 flex items-center gap-3.5 border-t border-white/6 pt-6">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-full
                     border border-dashed border-white/12 bg-white/[0.02]"
        >
          <UserRound className="size-5 text-white/14" strokeWidth={1.4} />
        </span>
        <div aria-hidden="true" className="flex-1 space-y-2">
          <div className="h-2.5 w-24 rounded-full bg-white/8" />
          <div className="h-2 w-16 rounded-full bg-white/5" />
        </div>
      </div>

      <div aria-hidden="true" className="mt-5">
        <Stars rating={0} />
      </div>
    </Reveal>
  );
}

function RealCard({ item, index }: { item: Testimonial; index: number }) {
  return (
    <Reveal
      as="li"
      delay={index * 0.08}
      className="group relative flex flex-col overflow-hidden rounded-card
                 border border-white/8 bg-white/[0.022] p-7
                 transition-[border-color,transform] duration-500
                 hover:-translate-y-1 hover:border-electric/35"
    >
      <Quote
        aria-hidden="true"
        className="size-7 text-electric-500/50"
        strokeWidth={1.4}
      />
      <blockquote className="mt-6 flex-1 text-[0.9375rem] leading-relaxed text-slate-300">
        {item.quote}
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-3.5 border-t border-white/6 pt-6">
        {item.photo ? (
          <img
            src={item.photo}
            alt=""
            loading="lazy"
            className="size-11 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full
                       border border-white/10 bg-white/[0.04]"
          >
            <UserRound className="size-5 text-slate-500" strokeWidth={1.4} />
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate font-sans text-sm font-medium text-soft">
            {item.name}
          </p>
          <p className="truncate text-xs text-slate-500">{item.company}</p>
        </div>
      </figcaption>
      <div className="mt-5">
        <Stars rating={item.rating} />
      </div>
    </Reveal>
  );
}

export function Testimonials() {
  if (!features.showTestimonialsSection) return null;

  const published = features.testimonialsPublished && testimonials.length > 0;

  return (
    <Section id="depoimentos" ariaLabel="Depoimentos de clientes" surface="light">
      <Container>
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow index="06">Depoimentos</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-h1 font-bold text-soft">
                O que dizem sobre{' '}
                <span className="text-gradient">nosso trabalho.</span>
              </h2>
            </Reveal>
          </div>

          {!published && (
            <Reveal delay={0.14} className="lg:max-w-sm">
              <p
                className="rounded-xl border border-white/10 bg-white/[0.025]
                           p-4 text-[0.8125rem] leading-relaxed text-slate-400"
              >
                <span className="font-semibold text-slate-200">
                  Estrutura em demonstração.
                </span>{' '}
                O espaço abaixo está reservado para depoimentos reais de clientes.
                Nenhuma avaliação fictícia é publicada aqui — assim que houver
                depoimentos coletados e autorizados, eles entram neste lugar.
              </p>
            </Reveal>
          )}
        </header>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {published
            ? testimonials
                .slice(0, 6)
                .map((item, i) => (
                  <RealCard key={item.name} item={item} index={i} />
                ))
            : [0, 1, 2].map((i) => <PlaceholderCard key={i} index={i} />)}
        </ul>
      </Container>
    </Section>
  );
}
