import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Info, Monitor, Smartphone } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn, scrollToId } from '@/lib/utils';
import { EASE } from '@/lib/motion';
import {
  onPreviewLayoutRequest,
  PREVIEW_STUDIO_ID,
} from '@/lib/previewRequest';
import {
  BRAND_MAX,
  layoutOptions,
  palettes,
  paletteById,
  segments,
  segmentById,
  type LayoutId,
  type PaletteId,
  type SegmentId,
} from '@/data/previewTemplates';
import { PreviewFrame, type Device } from '@/components/sections/PreviewFrame';

/**
 * ═══════════════════════════════════════════════════════════════════
 *  PRÉVIA INSTANTÂNEA  (#previa)
 * ═══════════════════════════════════════════════════════════════════
 *
 *  O visitante digita o nome do próprio negócio e vê, na hora, como
 *  uma página dele poderia ficar. É a ferramenta de captação da
 *  seção de contato que vem logo abaixo.
 *
 *  COMO FUNCIONA — e o que NÃO acontece:
 *    · composição de template, 100% no navegador (ver previewTemplates.ts);
 *    · sem IA, sem chave de API, sem servidor, sem custo por uso;
 *    · nada é enviado para fora e nada é salvo — o estado vive só
 *      neste componente e se perde ao recarregar a página.
 *
 *  Se um dia a prévia passar a usar IA, o aviso ao visitante no fim
 *  da seção precisa mudar junto: hoje ele promete que nada sai do
 *  navegador, e essa promessa tem de continuar verdadeira.
 * ═══════════════════════════════════════════════════════════════════
 */

/** O cardápio nasce para a tela do celular; os outros, para a do computador. */
const deviceFor = (layout: LayoutId): Device =>
  layout === 'cardapio' ? 'mobile' : 'desktop';

/* Abre no segmento de varejo: a grade de produtos em azul elétrico é
   a prévia que mostra mais coisa de uma só vez. */
const INITIAL_SEGMENT: SegmentId = 'varejo';

const fieldBase =
  'w-full rounded-xl border border-hairline bg-white/[0.025] text-[0.9375rem] text-soft ' +
  'placeholder:text-slate-600 transition-[border-color,background-color,box-shadow] ' +
  'duration-300 outline-none hover:border-white/18 ' +
  'focus:border-electric/70 focus:bg-white/[0.045] ' +
  'focus:shadow-[0_0_0_4px_rgba(37,99,235,0.14)]';

const controlLabel =
  'mb-2 block text-[0.75rem] font-medium uppercase tracking-[0.14em] text-slate-400';

/**
 * Rótulo dos controles. Vira `<label>` só quando aponta para um campo
 * de verdade; nos grupos de botões o nome acessível vem do
 * `aria-label` do grupo, e um `<label>` sem destino seria inútil.
 */
function ControlLabel({
  children,
  htmlFor,
}: {
  children: React.ReactNode;
  htmlFor?: string;
}) {
  if (htmlFor) {
    return (
      <label htmlFor={htmlFor} className={controlLabel}>
        {children}
      </label>
    );
  }
  return <span className={controlLabel}>{children}</span>;
}

/**
 * Botão de opção. Usa `aria-pressed` em vez de `role="tab"`: a
 * semântica de aba exigiria navegação por setas, que estes grupos não
 * implementam. Como alternância, o Tab do teclado já basta.
 */
function Choice({
  active,
  onClick,
  children,
  className,
  flash = false,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  /**
   * Realce temporário de quem chegou aqui por um botão do portfólio:
   * sem ele, a prévia troca de formato longe dos olhos do visitante e
   * parece que o botão não fez nada.
   *
   * É um estado do React, e não uma animação CSS, porque o arquivo de
   * estilos zera toda animação sob `prefers-reduced-motion` — o
   * realce ainda precisa APARECER para quem pediu menos movimento.
   */
  flash?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3.5 py-2',
        'text-[0.8125rem] font-medium transition-colors duration-300',
        /* Os três estados são exclusivos de propósito: duas classes
           `shadow-*` na mesma lista brigariam na folha de estilo, e
           qual venceria não dependeria da ordem escrita aqui. */
        active && flash
          ? 'border-electric bg-electric/25 text-white shadow-[0_0_0_4px_rgba(37,99,235,0.26)]'
          : active
            ? 'border-electric/45 bg-electric/15 text-white shadow-[0_0_24px_-8px_rgba(37,99,235,0.8)]'
            : 'border-white/8 bg-white/[0.025] text-slate-400 hover:text-slate-100',
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Preview() {
  const reduced = useReducedMotion();

  const [brand, setBrand] = useState('');
  const [segmentId, setSegmentId] = useState<SegmentId>(INITIAL_SEGMENT);
  const [layout, setLayout] = useState<LayoutId>(
    segmentById(INITIAL_SEGMENT).defaultLayout,
  );
  const [paletteId, setPaletteId] = useState<PaletteId>(
    segmentById(INITIAL_SEGMENT).defaultPalette,
  );
  const [device, setDevice] = useState<Device>(
    deviceFor(segmentById(INITIAL_SEGMENT).defaultLayout),
  );

  /* Trocar de segmento sugere formato e cor — mas só enquanto o
     visitante não tiver escolhido os seus. Depois disso, a escolha
     dele manda, e o segmento mexe apenas no conteúdo. */
  const touched = useRef({
    segment: false,
    layout: false,
    palette: false,
    device: false,
  });

  const chooseSegment = useCallback((id: SegmentId) => {
    const next = segmentById(id);
    setSegmentId(id);
    if (!touched.current.palette) setPaletteId(next.defaultPalette);
    if (!touched.current.layout) {
      setLayout(next.defaultLayout);
      if (!touched.current.device) setDevice(deviceFor(next.defaultLayout));
    }
  }, []);

  const chooseLayout = useCallback((id: LayoutId) => {
    touched.current.layout = true;
    setLayout(id);
    if (!touched.current.device) setDevice(deviceFor(id));
  }, []);

  /* ── Chegada pelo portfólio ───────────────────────────────────────
     Os cards de #projetos pedem um formato e rolam até aqui (ver
     src/lib/previewRequest.ts). O pedido conta como escolha do
     visitante: `chooseLayout` marca `touched.layout`, então trocar de
     segmento depois já não desfaz o formato que ele pediu. */
  /* Contador, não booleano: dois pedidos seguidos (o visitante clica
     num card, volta e clica em outro) precisam reiniciar o realce, e
     passar `true` de novo a um estado que já é `true` não muda nada
     no React — o relógio ficaria preso no primeiro pedido. */
  const [requestCount, setRequestCount] = useState(0);

  useEffect(
    () =>
      onPreviewLayoutRequest(({ layout: asked, segment: suggested }) => {
        /* O segmento vem ANTES do formato: `chooseSegment` também
           mexeria no formato se achasse que ninguém escolheu um, e
           `chooseLayout` logo em seguida dá a palavra final ao que o
           card pediu. Invertida, a ordem desfaria o pedido.

           A sugestão só vale enquanto o visitante não tiver dito de
           que ramo é o negócio dele. */
        if (suggested && !touched.current.segment) chooseSegment(suggested);
        chooseLayout(asked);
        setRequestCount((n) => n + 1);
      }),
    [chooseLayout, chooseSegment],
  );

  /* O realce se apaga sozinho: passado o tempo de ler, o grupo de
     formatos volta a ser um controle comum. */
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (requestCount === 0) return;
    setFlash(true);
    const timer = window.setTimeout(() => setFlash(false), 2600);
    return () => window.clearTimeout(timer);
  }, [requestCount]);

  const seg = segmentById(segmentId);
  const palette = paletteById(paletteId);
  const layoutInfo =
    layoutOptions.find((option) => option.id === layout) ?? layoutOptions[0];

  return (
    <Section id="previa" ariaLabel="Prévia instantânea do seu site" surface="light">
      <Container>
        <header className="max-w-3xl">
          <Reveal>
            <Eyebrow index="08">Prévia instantânea</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-h1 font-bold text-soft">
              Veja o seu negócio <span className="text-gradient">no ar.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-lead text-slate-400">
              Escreva o nome da sua empresa, escolha o segmento e a cor. A página se
              monta na hora, aqui mesmo no seu navegador.
            </p>
          </Reveal>
        </header>

        <div
          id={PREVIEW_STUDIO_ID}
          /* `scroll-mt` cobre o cabeçalho fixo caso alguém chegue aqui
             por link direto; a rolagem feita por `scrollToId` já
             desconta essa altura sozinha. */
          className="mt-14 scroll-mt-28 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10"
        >
          {/* ── Controles ──────────────────────────────────────────── */}
          <Reveal className="lg:col-span-4" from="left">
            <div className="flex flex-col gap-7">
              <div>
                <ControlLabel htmlFor="previa-nome">Nome do negócio</ControlLabel>
                <input
                  id="previa-nome"
                  type="text"
                  value={brand}
                  onChange={(event) => setBrand(event.target.value)}
                  maxLength={BRAND_MAX}
                  /* Campo de brinquedo: o navegador não deve guardar
                     nem sugerir nada aqui. */
                  autoComplete="off"
                  placeholder="Ex.: Café da Esquina"
                  className={cn(fieldBase, 'h-12 px-4')}
                />
              </div>

              <div>
                <ControlLabel htmlFor="previa-segmento">Segmento</ControlLabel>
                <div className="relative">
                  <select
                    id="previa-segmento"
                    value={segmentId}
                    onChange={(event) => {
                      touched.current.segment = true;
                      chooseSegment(event.target.value as SegmentId);
                    }}
                    className={cn(
                      fieldBase,
                      'h-12 cursor-pointer appearance-none pl-4 pr-10',
                    )}
                  >
                    {segments.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 size-2
                               -translate-y-2/3 rotate-45 border-b border-r
                               border-slate-500"
                  />
                </div>
              </div>

              <div>
                <ControlLabel>Cor principal</ControlLabel>
                <div
                  role="group"
                  aria-label="Cor principal da prévia"
                  /* gap-1.5, não gap-2: na coluna de 279px do breakpoint
                     lg, os seis círculos com gap-2 pedem 280px e a
                     última cor cai sozinha para a linha de baixo. */
                  className="flex flex-wrap gap-1.5"
                >
                  {palettes.map((option) => {
                    const active = option.id === paletteId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          touched.current.palette = true;
                          setPaletteId(option.id);
                        }}
                        aria-pressed={active}
                        title={option.label}
                        className={cn(
                          'relative grid size-10 place-items-center rounded-full',
                          'border transition-colors duration-300',
                          active
                            ? 'border-white/70'
                            : 'border-white/10 hover:border-white/35',
                        )}
                      >
                        <span className="sr-only">{option.label}</span>
                        <span
                          aria-hidden="true"
                          className="size-6 rounded-full"
                          style={{
                            background: `linear-gradient(140deg, ${option.accent}, ${option.deep})`,
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <ControlLabel>Formato</ControlLabel>
                <div
                  role="group"
                  aria-label="Formato da página"
                  className="flex flex-wrap gap-2"
                >
                  {layoutOptions.map((option) => (
                    <Choice
                      key={option.id}
                      active={option.id === layout}
                      flash={flash}
                      onClick={() => chooseLayout(option.id)}
                    >
                      <option.icon
                        aria-hidden="true"
                        className="size-3.5 shrink-0"
                        strokeWidth={1.8}
                      />
                      {option.label}
                    </Choice>
                  ))}
                </div>
              </div>

              <div>
                <ControlLabel>Tela</ControlLabel>
                <div
                  role="group"
                  aria-label="Tamanho de tela da prévia"
                  className="flex flex-wrap gap-2"
                >
                  <Choice
                    active={device === 'desktop'}
                    onClick={() => {
                      touched.current.device = true;
                      setDevice('desktop');
                    }}
                  >
                    <Monitor
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={1.8}
                    />
                    Computador
                  </Choice>
                  <Choice
                    active={device === 'mobile'}
                    onClick={() => {
                      touched.current.device = true;
                      setDevice('mobile');
                    }}
                  >
                    <Smartphone
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={1.8}
                    />
                    Celular
                  </Choice>
                </div>
              </div>

              <div className="hidden lg:block">
                <Button
                  arrow
                  size="lg"
                  onClick={() => scrollToId('contato', reduced)}
                  className="w-full"
                >
                  Quero uma página assim
                </Button>
              </div>
            </div>
          </Reveal>

          {/* ── Janela ─────────────────────────────────────────────── */}
          <Reveal className="lg:col-span-8" delay={0.1}>
            <div className="flex min-h-[27rem] flex-col justify-center lg:min-h-[32rem]">
              {/* A maquete é decorativa: quem usa leitor de tela recebe
                  o resumo em texto logo abaixo, não a árvore inteira.

                  `data-surface="dark"` isola o quadro do fundo claro
                  da seção: ele desenha a página de OUTRA marca, com a
                  paleta que o visitante escolheu nos controles, e não
                  pode herdar as cores da NEW WRLD. */}
              <div aria-hidden="true" data-surface="dark">
                {reduced ? (
                  <PreviewFrame
                    brand={brand}
                    seg={seg}
                    palette={palette}
                    layout={layout}
                    device={device}
                  />
                ) : (
                  <motion.div
                    /* A chave remonta o quadro a cada troca de formato
                       ou de tela, e a entrada roda de novo. Digitar o
                       nome não muda a chave: o texto atualiza sem
                       piscar a janela inteira. */
                    key={`${layout}-${device}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <PreviewFrame
                      brand={brand}
                      seg={seg}
                      palette={palette}
                      layout={layout}
                      device={device}
                    />
                  </motion.div>
                )}
              </div>

              {/* Resumo falado. Não inclui o nome digitado de propósito:
                  senão o leitor de tela anunciaria cada tecla. */}
              <p aria-live="polite" className="sr-only">
                {`Prévia de ${layoutInfo.label.toLowerCase()} para ${seg.label.toLowerCase()}, na cor ${palette.label.toLowerCase()}, em tela de ${device === 'mobile' ? 'celular' : 'computador'}.`}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-slate-500">
                <strong className="font-semibold text-slate-300">
                  {layoutInfo.label}.
                </strong>{' '}
                {layoutInfo.note}
              </p>
            </div>
          </Reveal>
        </div>

        {/* ── Aviso de transparência ───────────────────────────────── */}
        <Reveal delay={0.16} className="mt-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p
              className="flex max-w-2xl gap-3 rounded-xl border border-amber-300/18
                         bg-amber-200/[0.045] p-4 text-[0.8125rem]
                         leading-relaxed text-amber-100/70"
            >
              <Info
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-amber-200/80"
              />
              <span>
                Esta prévia é montada por{' '}
                <strong className="font-semibold">template</strong>, no seu próprio
                navegador: nada é enviado para a NEW WRLD e nada fica salvo. Os
                textos e valores são exemplos de preenchimento — o projeto real é
                desenhado do zero, com o seu conteúdo e a sua identidade.
              </span>
            </p>

            <div className="lg:hidden">
              <Button
                arrow
                size="lg"
                onClick={() => scrollToId('contato', reduced)}
                className="w-full"
              >
                Quero uma página assim
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
