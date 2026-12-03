import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, Maximize2, Wand2 } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { EASE } from '@/lib/motion';
import { cn, scrollToId } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSpotlight } from '@/hooks/useSpotlight';
import {
  PREVIEW_STUDIO_ID,
  requestPreviewLayout,
  type PreviewRequest,
} from '@/lib/previewRequest';
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from '@/data/projects';
import { ProjectMockup } from './ProjectMockup';
import { ProjectDialog } from './ProjectDialog';

function ProjectCard({
  project,
  onOpen,
  onPreview,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  onPreview: (request: PreviewRequest) => void;
}) {
  const { ref, onPointerMove } = useSpotlight<HTMLElement>();

  /* Numa constante local, e não lido direto de `project` lá embaixo:
     o TypeScript descarta o estreitamento de tipo de uma propriedade
     ao atravessar um callback, então `project.preview` voltaria a ser
     `LayoutId | undefined` dentro do onClick, mesmo guardado pelo
     `&&`. A constante mantém o tipo já estreitado. */
  const previewLayout = project.preview;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        onPointerMove={onPointerMove}
        className="group relative flex h-full flex-col overflow-hidden rounded-card
                   border border-white/8 bg-white/[0.022]
                   transition-[transform,border-color,box-shadow] duration-500
                   ease-[cubic-bezier(0.16,1,0.3,1)]
                   hover:-translate-y-1.5 hover:border-electric/40
                   hover:shadow-[0_26px_70px_-30px_rgba(37,99,235,0.6)]"
      >
        {/* ── Capa ─────────────────────────────────────────────────
            Permanece em tema escuro dentro da seção clara: as fotos
            dos projetos são peças escuras e as maquetes do
            `ProjectMockup` desenham interfaces próprias, que não
            devem seguir o fundo da página. */}
        <div
          data-surface="dark"
          className="relative aspect-16/11 overflow-hidden border-b border-white/6"
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.alt ?? ''}
              width={1000}
              height={688}
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition-transform duration-700
                         ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          ) : (
            <ProjectMockup project={project} />
          )}

          {/* Selo de conceito — só nas peças sem cliente por trás.
              Os produtos NFC são reais e não levam selo. */}
          {project.concept && (
            <span
              className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5
                         rounded-full border border-amber-300/25 bg-amber-200/10
                         px-2.5 py-1 text-[0.625rem] font-semibold uppercase
                         tracking-[0.14em] text-amber-200/90 backdrop-blur-md"
            >
              <Info aria-hidden="true" className="size-3" />
              Conceito
            </span>
          )}

          <span
            aria-hidden="true"
            className="spotlight pointer-events-none absolute inset-0 opacity-0
                       transition-opacity duration-500 group-hover:opacity-100"
          />
        </div>

        {/* ── Texto ────────────────────────────────────────────── */}
        <div className="flex flex-1 flex-col p-6">
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-electric-400">
            {project.category}
          </p>
          <h3 className="mt-2.5 font-display text-h3 font-semibold text-soft">
            {project.name}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-500">
            {project.summary}
          </p>

          {/* ── Ações ──────────────────────────────────────────────
              "Ver detalhes" explica a peça; "Ver com meu nome" troca
              o assunto para o visitante. A segunda só existe nas peças
              que o gerador de prévia sabe montar (campo `preview` em
              projects.ts) — ver o comentário lá antes de preencher
              mais alguma.

              Em `flex-wrap` de propósito: nas colunas estreitas do
              breakpoint `sm` os dois rótulos não cabem lado a lado, e
              é melhor que o segundo caia para a linha de baixo do que
              encolher a área de toque. */}
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-2 text-sm font-medium
                         text-slate-400 transition-colors duration-300
                         hover:text-electric-200"
            >
              Ver detalhes
              <Maximize2
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300
                           group-hover:scale-110"
              />
            </button>

            {previewLayout && (
              <button
                type="button"
                onClick={() =>
                  onPreview({
                    layout: previewLayout,
                    segment: project.previewSegment,
                  })
                }
                /* O rótulo visível abre o nome acessível, como manda o
                   critério "label in name" da WCAG; o resto só diz de
                   qual card este botão é, já que a grade repete o
                   mesmo rótulo em várias peças. */
                aria-label={`Ver com meu nome — prévia no formato de ${project.name}`}
                className="inline-flex items-center gap-1.5 rounded-full
                           border border-electric/35 bg-electric/[0.07]
                           px-3 py-1.5 text-[0.75rem] font-medium
                           text-electric-200 transition-colors duration-300
                           hover:border-electric/70 hover:bg-electric/15
                           hover:text-white"
              >
                <Wand2 aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
                Ver com meu nome
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('Todos');
  const [selected, setSelected] = useState<Project | null>(null);
  const reduced = useReducedMotion();

  const visible = useMemo(
    () =>
      filter === 'Todos' ? projects : projects.filter((p) => p.category === filter),
    [filter],
  );

  /* A ordem importa: o pedido de formato é despachado ANTES da
     rolagem, para que a prévia já esteja montada no formato certo
     quando ela entrar na tela. Invertido, o visitante veria o quadro
     trocar debaixo do nariz no fim da rolagem.

     A mira é o estúdio, e não o topo de #previa — ver a explicação
     em PREVIEW_STUDIO_ID. O bloco "E o seu, como ficaria?" logo
     abaixo continua indo ao topo da seção, porque lá o visitante
     ainda não escolheu nada e o título é o que apresenta a
     ferramenta. */
  function openPreview(request: PreviewRequest) {
    requestPreviewLayout(request);
    scrollToId(PREVIEW_STUDIO_ID, reduced);
  }

  return (
    <Section id="projetos" ariaLabel="Projetos e portfólio" surface="light">
      <Container>
        <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow index="03">Projetos e portfólio</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-h1 font-bold text-soft">
                Ideias que se tornam{' '}
                <span className="text-gradient">realidade.</span>
              </h2>
            </Reveal>
          </div>

          {/* Aviso de transparência — exigido pela própria marca */}
          <Reveal delay={0.14} className="lg:max-w-sm">
            <p
              className="flex gap-3 rounded-xl border border-amber-300/18
                         bg-amber-200/[0.045] p-4 text-[0.8125rem]
                         leading-relaxed text-amber-100/70"
            >
              <Info
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-amber-200/80"
              />
              <span>
                As peças de{' '}
                <strong className="font-semibold">tecnologia NFC</strong> são
                produtos reais da NEW WRLD. As demais estão marcadas como{' '}
                <strong className="font-semibold">conceito</strong>: demonstram
                linguagem visual e escopo de trabalho, e não representam clientes ou
                projetos entregues.
              </span>
            </p>
          </Reveal>
        </header>

        {/* ── Filtros ────────────────────────────────────────────── */}
        <Reveal delay={0.18}>
          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="mt-12 flex flex-wrap gap-2"
          >
            {projectFilters.map((item) => {
              const isActive = filter === item;
              const count =
                item === 'Todos'
                  ? projects.length
                  : projects.filter((p) => p.category === item).length;

              return (
                <button
                  key={item}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setFilter(item)}
                  className={cn(
                    // `isolate` prende o -z-10 das cápsulas dentro do
                    // botão; sem ele, elas caem atrás do fundo da página.
                    'relative isolate inline-flex items-center gap-2 rounded-full px-4 py-2',
                    'text-sm font-medium transition-colors duration-300',
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId={reduced ? undefined : 'project-filter'}
                      aria-hidden="true"
                      transition={{ duration: 0.45, ease: EASE }}
                      className="absolute inset-0 -z-10 rounded-full
                                 border border-electric/45 bg-electric/15
                                 shadow-[0_0_24px_-6px_rgba(37,99,235,0.8)]"
                    />
                  )}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full
                                 border border-white/8 bg-white/[0.025]"
                    />
                  )}
                  {item}
                  <span
                    className={cn(
                      'text-[0.6875rem] tabular-nums',
                      isActive ? 'text-electric-200' : 'text-slate-600',
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ── Grade ──────────────────────────────────────────────── */}
        <motion.ul
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setSelected}
                onPreview={openPreview}
              />
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* ── Ponte para a prévia ────────────────────────────────────
            O visitante acabou de ver o que a NEW WRLD faz para os
            outros; o passo natural é ver como ficaria o dele. A
            seção #previa fica logo adiante na mesma página, então
            isto é uma rolagem — não uma saída do site. */}
        <Reveal delay={0.1}>
          <div
            className="mt-14 flex flex-col gap-6 rounded-card border border-white/8
                       bg-white/[0.022] p-6 sm:flex-row sm:items-center
                       sm:justify-between sm:gap-10 sm:p-8"
          >
            <div className="max-w-xl">
              <h3 className="font-display text-h3 font-semibold text-soft">
                E o seu, como ficaria?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                Monte uma prévia do seu segmento em segundos, aqui mesmo na página —
                sem cadastro, sem custo e sem compromisso.
              </p>
            </div>

            <LinkButton
              href="#previa"
              size="lg"
              arrow
              className="shrink-0 max-sm:w-full"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('previa', reduced);
              }}
            >
              Ver a prévia do seu
            </LinkButton>
          </div>
        </Reveal>
      </Container>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
