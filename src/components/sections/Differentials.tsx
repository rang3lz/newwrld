import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { differentials } from '@/data/content';
import symbol from '@/assets/images/simbolo-lampada.webp';

export function Differentials() {
  return (
    <Section id="diferenciais" ariaLabel="Diferenciais da NEW WRLD">
      {/* Halo holográfico atrás da grade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-96
                   bg-[radial-gradient(50%_55%_at_50%_50%,rgba(11,61,145,0.26),transparent_72%)]"
      />

      <Container>
        <header className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow index="05" align="center">
              Diferenciais
            </Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-h1 font-bold text-soft">
              Por que escolher a <span className="text-gradient">NEW WRLD?</span>
            </h2>
          </Reveal>
        </header>

        {/* Grade com filetes internos: um bloco único, não oito cartões
            soltos — reforça a ideia de sistema integrado. */}
        <ul
          className="mt-14 grid gap-px overflow-hidden rounded-card
                     border border-white/8 bg-white/6
                     sm:grid-cols-2 lg:grid-cols-4"
        >
          {differentials.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={Math.min(i * 0.05, 0.3)}
              distance={18}
              className="group relative overflow-hidden bg-void/94 p-7
                         transition-colors duration-500 hover:bg-surface-2/70"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0
                           transition-opacity duration-500 group-hover:opacity-100
                           bg-[radial-gradient(110%_80%_at_50%_0%,rgba(37,99,235,0.18),transparent_64%)]"
              />
              {/* Fio que acende no topo do bloco */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px scale-x-0
                           bg-linear-to-r from-transparent via-electric-300 to-transparent
                           transition-transform duration-600
                           ease-[cubic-bezier(0.16,1,0.3,1)]
                           group-hover:scale-x-100"
              />

              <div className="relative">
                <item.icon
                  aria-hidden="true"
                  strokeWidth={1.4}
                  className="size-6 text-electric-400 transition-[color,filter,transform]
                             duration-500 group-hover:-translate-y-0.5
                             group-hover:text-electric-200
                             group-hover:[filter:drop-shadow(0_0_11px_rgba(79,133,245,0.8))]"
                />
                <h3 className="mt-6 font-display text-[0.9375rem] font-semibold text-soft">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Assinatura da seção */}
        <Reveal delay={0.2}>
          <div className="mt-12 flex items-center justify-center gap-4">
            <span aria-hidden="true" className="hairline max-w-24" />
            <img
              src={symbol}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-7 w-auto opacity-70"
            />
            <span aria-hidden="true" className="hairline max-w-24" />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
