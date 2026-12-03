import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { GlowCard } from '@/components/ui/GlowCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn, scrollToId } from '@/lib/utils';
import { solutions, type Solution } from '@/data/solutions';
import flame from '@/assets/images/simbolo-lampada.webp';

function SolutionCard({ solution, index }: { solution: Solution; index: number }) {
  const reduced = useReducedMotion();
  const { icon: Icon, featured } = solution;

  return (
    <Reveal
      as="li"
      delay={Math.min(index * 0.06, 0.36)}
      className={cn('col-span-1 sm:col-span-6', solution.span)}
    >
      <GlowCard
        glow={featured ? 'strong' : 'soft'}
        className="h-full"
        innerClassName={cn('flex flex-col p-6 sm:p-7', featured && 'lg:p-9')}
      >
        {/* Tratamento exclusivo dos cards em destaque: luz de canto e
            o símbolo da marca em marca d'água, que preenche a altura
            extra do card sem exigir texto de enchimento. */}
        {featured && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10
                         bg-[radial-gradient(90%_70%_at_100%_0%,rgba(29,78,216,0.2),transparent_62%)]"
            />
            <img
              src={flame}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute -bottom-10 -right-8 -z-10
                         hidden h-56 w-auto opacity-[0.07] blur-[0.5px]
                         transition-[opacity,transform] duration-700
                         ease-[cubic-bezier(0.16,1,0.3,1)]
                         group-hover:scale-105 group-hover:opacity-20 lg:block"
            />
          </>
        )}

        <div className="flex items-start justify-between gap-4">
          {/* Ícone em cápsula de vidro */}
          <span
            className={cn(
              'grid shrink-0 place-items-center rounded-2xl border border-white/10',
              'bg-linear-to-b from-white/8 to-white/[0.02]',
              'transition-[border-color,box-shadow] duration-500',
              'group-hover:border-electric/45',
              'group-hover:shadow-[0_0_28px_-6px_rgba(37,99,235,0.7)]',
              featured ? 'size-14' : 'size-12',
            )}
          >
            <Icon
              aria-hidden="true"
              strokeWidth={1.4}
              className={cn(
                'text-electric-300 transition-[color,filter] duration-500',
                'group-hover:text-electric-100',
                'group-hover:[filter:drop-shadow(0_0_9px_rgba(125,168,255,0.9))]',
                featured ? 'size-6' : 'size-5',
              )}
            />
          </span>

          <span
            aria-hidden="true"
            className="font-display text-xs font-semibold tabular-nums
                       text-white/15 transition-colors duration-500
                       group-hover:text-electric-500/60"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3
          className={cn(
            'mt-6 font-display font-semibold text-soft',
            featured ? 'text-h3 sm:text-2xl' : 'text-[1.0625rem]',
          )}
        >
          {solution.title}
        </h3>

        <p
          className={cn(
            'mt-3 text-slate-500',
            featured
              ? 'max-w-md text-[0.9375rem] leading-relaxed'
              : 'text-sm leading-relaxed',
          )}
        >
          {solution.description}
        </p>

        {/* Tópicos — só nos cards com espaço para respirar */}
        {featured && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {solution.highlights.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/8 bg-white/[0.03]
                           px-3 py-1 text-[0.6875rem] font-medium uppercase
                           tracking-wider text-slate-400"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        {/* Ação — empurrada para o rodapé do card */}
        <a
          href={solution.href}
          onClick={(e) => {
            e.preventDefault();
            scrollToId(solution.href.replace('#', ''), reduced);
          }}
          aria-label={`Saiba mais sobre ${solution.title}`}
          className="mt-auto inline-flex w-fit items-center gap-2 pt-7
                     text-sm font-medium text-slate-400
                     transition-colors duration-300 hover:text-electric-200"
        >
          Saiba mais
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300
                       ease-[cubic-bezier(0.16,1,0.3,1)]
                       group-hover:translate-x-1"
          />
        </a>
      </GlowCard>
    </Reveal>
  );
}

export function Solutions() {
  return (
    <Section id="solucoes" ariaLabel="Soluções da NEW WRLD">
      <Container>
        <header className="max-w-3xl">
          <Reveal>
            <Eyebrow index="02">Nossas soluções</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-h1 font-bold text-soft">
              Soluções para uma <span className="text-gradient">nova era.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-lead text-slate-400">
              Tudo o que sua empresa precisa para evoluir no mundo digital.
            </p>
          </Reveal>
        </header>

        {/* Bento grid: 12 colunas em desktop, 2 em tablet, 1 em celular.
            O desenho da grade vem do campo `span` de cada solução. */}
        <ul
          className="mt-14 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4
                     sm:grid-cols-12 sm:gap-5 lg:mt-16 lg:grid-cols-12"
        >
          {solutions.map((solution, i) => (
            <SolutionCard key={solution.id} solution={solution} index={i} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
