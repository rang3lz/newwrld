import type { ComponentType, ReactNode } from 'react';
import { Check, Lock, Menu, Search, ShoppingCart, Wifi } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  brandDomain,
  brandInitials,
  brandName,
  type LayoutId,
  type Palette,
  type Segment,
} from '@/data/previewTemplates';

/**
 * ═══════════════════════════════════════════════════════════════════
 *  PRÉVIA — A PÁGINA DESENHADA DENTRO DA JANELA
 * ═══════════════════════════════════════════════════════════════════
 *
 *  Tudo aqui é CSS: nenhuma imagem é baixada, nenhuma requisição é
 *  feita, nada é salvo. As "fotos" são blocos com a cor escolhida.
 *
 *  ⚠️  O LAYOUT RESPONDE À LARGURA DA JANELA, NÃO À DA TELA.
 *      As variantes `@xl:` vêm de uma container query ancorada no
 *      `@container` da própria página de mentira. É por isso que o
 *      quadro de celular mostra a versão estreita mesmo num monitor,
 *      e que a janela de navegador aberta num celular (≈350px) se
 *      reorganiza em vez de espremer quatro colunas. Trocar isso por
 *      breakpoints de tela (`lg:`) quebra os dois casos de uma vez.
 *
 *  ⚠️  NADA NESTA ÁRVORE PODE RECEBER FOCO.
 *      A janela inteira é marcada com `aria-hidden` na seção (é uma
 *      maquete, não uma interface navegável) — então botões e links
 *      são <span>, nunca <button> ou <a>. Um elemento focável dentro
 *      de uma região `aria-hidden` é exatamente o defeito que o
 *      atributo deveria evitar.
 *
 *  ⚠️  SEM FILTRO SVG, SEM BLUR EM ÁREA GRANDE.
 *      A prévia repinta a cada tecla digitada. O motivo da chama
 *      animada ter sido removida do site (ver About.tsx) vale em
 *      dobro aqui: só cor, borda e gradiente.
 * ═══════════════════════════════════════════════════════════════════
 */

export type Device = 'desktop' | 'mobile';

type MockProps = {
  brand: string;
  seg: Segment;
};

/** Cor de destaque diluída em branco — fundos e cápsulas suaves. */
const tint = (pct: number) => `color-mix(in srgb, var(--accent) ${pct}%, #ffffff)`;

const ACCENT_GRADIENT = 'linear-gradient(150deg, var(--accent), var(--deep))';

/* ═══════════════════════════════════════════════════════════════════
   PEÇAS COMPARTILHADAS
   ═══════════════════════════════════════════════════════════════════ */

function BrandMark({ brand, small }: { brand: string; small?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span
        className={cn(
          'grid shrink-0 place-items-center rounded-lg font-display font-bold text-white',
          small ? 'size-6 text-[0.5rem]' : 'size-7 text-[0.625rem]',
        )}
        style={{ background: ACCENT_GRADIENT }}
      >
        {brandInitials(brand)}
      </span>
      <span
        className={cn(
          'truncate font-display font-bold tracking-tight text-[#0f172a]',
          small ? 'text-[0.6875rem]' : 'text-[0.8125rem]',
        )}
      >
        {brandName(brand)}
      </span>
    </span>
  );
}

/** Cabeçalho do site: marca, menu e a ação principal. */
function TopBar({
  brand,
  seg,
  middle,
  cta = true,
}: MockProps & { middle?: ReactNode; cta?: boolean }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-2.5">
      <BrandMark brand={brand} />

      {/* O meio absorve a sobra: sem isso, duas margens automáticas
          disputam o espaço e a ação principal não encosta na direita. */}
      <div className="flex min-w-0 flex-1 items-center justify-end gap-2.5">
        {middle ?? (
          <nav className="hidden items-center gap-4 text-[0.6875rem] font-medium text-slate-500 @xl:flex">
            {seg.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </nav>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Menu className="size-4 text-slate-400 @xl:hidden" strokeWidth={1.8} />
        {cta && (
          <span
            className="hidden rounded-full px-3 py-1.5 text-[0.625rem] font-semibold text-white @xl:inline-block"
            style={{ background: 'var(--accent)' }}
          >
            {seg.cta}
          </span>
        )}
      </div>
    </div>
  );
}

/** Bloco que ocupa o lugar da fotografia principal. */
function HeroVisual({ seg, className }: { seg: Segment; className?: string }) {
  const Icon = seg.itemIcon;
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-slate-200/70',
        className,
      )}
      style={{ background: ACCENT_GRADIENT }}
    >
      {/* Reflexo diagonal: dá volume sem custo de pintura */}
      <span className="pointer-events-none absolute -inset-8 rotate-12 bg-[linear-gradient(100deg,transparent_42%,rgba(255,255,255,0.18)_50%,transparent_58%)]" />
      <Icon
        className="absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-1/2 text-white/80"
        strokeWidth={1.1}
      />
      <div className="absolute inset-x-3 bottom-3 space-y-1.5">
        <span className="block h-1.5 w-2/3 rounded-full bg-white/55" />
        <span className="block h-1.5 w-1/3 rounded-full bg-white/30" />
      </div>
    </div>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-block rounded-full px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-[0.12em]"
      style={{ background: tint(15), color: 'var(--deep)' }}
    >
      {children}
    </span>
  );
}

function Buttons({ seg }: { seg: Segment }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span
        className="rounded-full px-3.5 py-2 text-[0.625rem] font-semibold text-white"
        style={{ background: 'var(--accent)' }}
      >
        {seg.cta}
      </span>
      <span className="rounded-full border border-slate-300 px-3.5 py-2 text-[0.625rem] font-semibold text-slate-600">
        {seg.ctaAlt}
      </span>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {items.map((item, i) => (
        <span
          key={item}
          className={cn(
            'rounded-full px-2.5 py-1 text-[0.5625rem] font-semibold',
            i === 0 ? 'text-white' : 'border border-slate-200 text-slate-500',
          )}
          style={i === 0 ? { background: 'var(--accent)' } : undefined}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function FooterStrip({ brand, seg }: MockProps) {
  return (
    <div
      className="mt-auto flex flex-wrap items-center justify-between gap-2
                 border-t border-slate-200 bg-slate-50 px-4 py-3
                 text-[0.5625rem] text-slate-400"
    >
      <span className="truncate">© {brandName(brand)}</span>
      <span className="flex gap-3">
        {seg.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   FORMATO 1 · SITE INSTITUCIONAL
   ═══════════════════════════════════════════════════════════════════ */

function SiteLayout({ brand, seg }: MockProps) {
  return (
    <div className="flex min-h-full flex-col">
      <TopBar brand={brand} seg={seg} />

      <div
        className="px-4 py-6"
        style={{ background: `linear-gradient(165deg, ${tint(10)}, #ffffff 72%)` }}
      >
        <div className="flex flex-col gap-5 @xl:flex-row @xl:items-center">
          <div className="@xl:w-[56%]">
            <Badge>{seg.badge}</Badge>
            <p className="mt-2.5 font-display text-[1.3125rem] font-bold leading-[1.12] tracking-tight text-[#0f172a]">
              {seg.headline(brandName(brand))}
            </p>
            <p className="mt-2 text-[0.6875rem] leading-relaxed text-slate-500">
              {seg.sub}
            </p>
            <Buttons seg={seg} />
          </div>
          <HeroVisual
            seg={seg}
            className="aspect-[16/9] @xl:aspect-[4/3] @xl:w-[44%]"
          />
        </div>
      </div>

      <div className="border-t border-slate-200 px-4 py-5">
        <div className="grid grid-cols-1 gap-3 @xl:grid-cols-3">
          {seg.features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
            >
              <span
                className="grid size-7 place-items-center rounded-lg"
                style={{ background: tint(14), color: 'var(--deep)' }}
              >
                <feature.icon className="size-3.5" strokeWidth={1.7} />
              </span>
              <p className="mt-2 font-display text-[0.75rem] font-semibold text-[#0f172a]">
                {feature.title}
              </p>
              <p className="mt-1 text-[0.625rem] leading-relaxed text-slate-500">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <FooterStrip brand={brand} seg={seg} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   FORMATO 2 · LANDING PAGE
   ═══════════════════════════════════════════════════════════════════ */

function LandingLayout({ brand, seg }: MockProps) {
  return (
    <div className="flex min-h-full flex-col">
      {/* Landing não tem menu: nada deve competir com a conversão. */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-2.5">
        <BrandMark brand={brand} small />
        <span
          className="shrink-0 text-[0.625rem] font-semibold"
          style={{ color: 'var(--deep)' }}
        >
          {seg.cta}
        </span>
      </div>

      <div
        className="flex-1 px-4 py-6"
        style={{ background: `linear-gradient(170deg, ${tint(11)}, #ffffff 78%)` }}
      >
        {/* Centrado na vertical: o cartão é mais alto que o texto e,
            alinhados pelo topo, sobraria um vazio embaixo à esquerda. */}
        <div className="flex flex-col gap-5 @xl:flex-row @xl:items-center">
          <div className="@xl:w-[54%]">
            <Badge>{seg.badge}</Badge>
            <p className="mt-2.5 font-display text-[1.375rem] font-bold leading-[1.1] tracking-tight text-[#0f172a]">
              {seg.headline(brandName(brand))}
            </p>
            <p className="mt-2 text-[0.6875rem] leading-relaxed text-slate-500">
              {seg.sub}
            </p>

            <ul className="mt-4 space-y-2">
              {seg.features.map((feature) => (
                <li key={feature.title} className="flex items-center gap-2">
                  <span
                    className="grid size-4 shrink-0 place-items-center rounded-full text-white"
                    style={{ background: 'var(--accent)' }}
                  >
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  <span className="text-[0.6875rem] font-medium text-slate-600">
                    {feature.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cartão de captação — o único objetivo da página */}
          <div
            className="w-full rounded-2xl border border-slate-200 bg-white p-4
                       shadow-[0_18px_40px_-24px_rgba(15,23,42,0.35)] @xl:w-[46%]"
          >
            <p className="font-display text-[0.8125rem] font-bold text-[#0f172a]">
              {seg.formTitle}
            </p>
            <div className="mt-3 space-y-2">
              {['Nome', 'WhatsApp', 'Mensagem'].map((label, i) => (
                <div key={label}>
                  <span className="block text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    {label}
                  </span>
                  <span
                    className={cn(
                      'mt-1 block rounded-lg border border-slate-200 bg-slate-50',
                      i === 2 ? 'h-9' : 'h-6',
                    )}
                  />
                </div>
              ))}
            </div>
            <span
              className="mt-3 block rounded-full py-2 text-center text-[0.625rem] font-semibold text-white"
              style={{ background: 'var(--accent)' }}
            >
              {seg.formCta}
            </span>
            <p className="mt-2 text-center text-[0.5625rem] leading-relaxed text-slate-400">
              {seg.formNote}
            </p>
          </div>
        </div>
      </div>

      <FooterStrip brand={brand} seg={seg} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   FORMATO 3 · LOJA VIRTUAL
   ═══════════════════════════════════════════════════════════════════ */

function LojaLayout({ brand, seg }: MockProps) {
  const Icon = seg.itemIcon;

  return (
    <div className="flex min-h-full flex-col">
      <TopBar
        brand={brand}
        seg={seg}
        cta={false}
        middle={
          <>
            <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <Search className="size-3 shrink-0 text-slate-400" strokeWidth={2} />
              <span className="truncate text-[0.5625rem] text-slate-400">
                Buscar em {brandName(brand)}
              </span>
            </span>
            <span className="relative shrink-0">
              <ShoppingCart className="size-4 text-slate-500" strokeWidth={1.8} />
              <span
                className="absolute -right-1 -top-1 grid size-3 place-items-center rounded-full text-[0.4375rem] font-bold text-white"
                style={{ background: 'var(--accent)' }}
              >
                2
              </span>
            </span>
          </>
        }
      />

      {/* Faixa de informação — estrutura de loja, sem promessa de preço */}
      <div
        className="px-4 py-1.5 text-center text-[0.5625rem] font-semibold text-white"
        style={{ background: 'var(--accent)' }}
      >
        Frete calculado no checkout · Pix, cartão e boleto
      </div>

      <div className="px-4 py-4">
        <Chips items={seg.categories} />

        <div className="mt-4 grid grid-cols-2 gap-3 @xl:grid-cols-4">
          {seg.items.map((item) => (
            <div
              key={item.name}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <div
                className="relative grid aspect-square place-items-center"
                style={{
                  background: `linear-gradient(145deg, ${tint(17)}, ${tint(6)})`,
                }}
              >
                <Icon
                  className="size-7 opacity-70"
                  strokeWidth={1.1}
                  style={{ color: 'var(--accent)' }}
                />
              </div>
              <div className="p-2.5">
                <p className="line-clamp-2 font-display text-[0.6875rem] font-semibold leading-snug text-[#0f172a]">
                  {item.name}
                </p>
                <p className="mt-0.5 truncate text-[0.5625rem] text-slate-400">
                  {item.note}
                </p>
                <p
                  className="mt-1.5 text-[0.75rem] font-bold"
                  style={{ color: 'var(--deep)' }}
                >
                  {item.price}
                </p>
                <span
                  className="mt-2 block rounded-full py-1.5 text-center text-[0.5625rem] font-semibold text-white"
                  style={{ background: 'var(--accent)' }}
                >
                  Adicionar
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FooterStrip brand={brand} seg={seg} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   FORMATO 4 · CARDÁPIO DIGITAL
   ═══════════════════════════════════════════════════════════════════ */

function CardapioLayout({ brand, seg }: MockProps) {
  const Icon = seg.itemIcon;

  return (
    <div className="flex min-h-full flex-col">
      {/* Capa com a marca sobreposta — o cardápio abre pelo QR Code,
          então a identificação do lugar vem antes de tudo.
          `overflow-hidden` é obrigatório: o reflexo é maior que a capa
          (-inset-8) e, sem recorte, passaria por cima do símbolo. */}
      <div
        className="relative h-20 overflow-hidden"
        style={{ background: ACCENT_GRADIENT }}
      >
        <span className="pointer-events-none absolute -inset-8 rotate-12 bg-[linear-gradient(100deg,transparent_44%,rgba(255,255,255,0.16)_50%,transparent_56%)]" />
      </div>

      {/* `relative` aqui não é enfeite: a capa acima também é
          `relative` e, sem posicionamento próprio, este bloco ficaria
          ATRÁS dela — o símbolo da marca sumiria pela metade. */}
      <div className="relative -mt-7 px-4">
        <span
          className="grid size-14 place-items-center rounded-2xl border-[3px] border-white font-display text-base font-bold text-white shadow-[0_10px_24px_-12px_rgba(15,23,42,0.6)]"
          style={{ background: ACCENT_GRADIENT }}
        >
          {brandInitials(brand)}
        </span>
        <p className="mt-2 truncate font-display text-[1.0625rem] font-bold tracking-tight text-[#0f172a]">
          {brandName(brand)}
        </p>
        <p className="mt-1 text-[0.625rem] text-slate-500">{seg.badge}</p>
      </div>

      <div className="px-4 py-4">
        <Chips items={seg.categories} />

        <ul className="mt-3.5 grid grid-cols-1 gap-2.5 @xl:grid-cols-2">
          {seg.items.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2.5"
            >
              <span
                className="grid size-11 shrink-0 place-items-center rounded-lg"
                style={{ background: tint(11) }}
              >
                <Icon
                  className="size-5"
                  strokeWidth={1.2}
                  style={{ color: 'var(--accent)' }}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 block font-display text-[0.75rem] font-semibold leading-snug text-[#0f172a]">
                  {item.name}
                </span>
                <span className="mt-0.5 block truncate text-[0.5625rem] text-slate-400">
                  {item.note}
                </span>
              </span>
              <span
                className="shrink-0 text-[0.75rem] font-bold"
                style={{ color: 'var(--deep)' }}
              >
                {item.price}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Barra fixa de pedido — o gesto final do cardápio */}
      <div className="mt-auto border-t border-slate-200 bg-white/95 px-4 py-3">
        <span
          className="block rounded-full py-2.5 text-center text-[0.6875rem] font-semibold text-white"
          style={{ background: 'var(--accent)' }}
        >
          {seg.cta}
        </span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   JANELA
   ═══════════════════════════════════════════════════════════════════ */

const LAYOUTS: Record<LayoutId, ComponentType<MockProps>> = {
  site: SiteLayout,
  landing: LandingLayout,
  loja: LojaLayout,
  cardapio: CardapioLayout,
};

type Props = {
  brand: string;
  seg: Segment;
  palette: Palette;
  layout: LayoutId;
  device: Device;
};

export function PreviewFrame({ brand, seg, palette, layout, device }: Props) {
  const Mock = LAYOUTS[layout];

  const page = (
    <div
      className="@container flex min-h-full flex-col bg-white font-sans"
      style={
        {
          '--accent': palette.accent,
          '--deep': palette.deep,
        } as React.CSSProperties
      }
    >
      <Mock brand={brand} seg={seg} />
    </div>
  );

  if (device === 'mobile') {
    return (
      <div
        className="mx-auto w-full max-w-[19.5rem] rounded-[2.25rem] border border-white/14
                   bg-[#0C1219] p-2 shadow-[0_34px_80px_-34px_rgba(0,0,0,0.95)]"
      >
        <div className="overflow-hidden rounded-[1.85rem] bg-white">
          {/* Barra de status: o detalhe que faz o quadro ler como celular */}
          <div className="flex items-center justify-between px-4 pb-1 pt-2.5 text-[0.5rem] font-semibold text-slate-400">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <Wifi className="size-2.5" strokeWidth={2.2} />
              <span className="h-2 w-3.5 rounded-sm border border-slate-300" />
            </span>
          </div>
          <div className="min-h-[29rem]">{page}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full overflow-hidden rounded-2xl border border-white/12
                 bg-[#0C1219] shadow-[0_34px_80px_-32px_rgba(0,0,0,0.95)]"
    >
      {/* Barra do navegador, com o domínio montado a partir do nome */}
      <div className="flex items-center gap-1.5 border-b border-white/8 bg-white/[0.04] px-3.5 py-2.5">
        <span className="size-1.5 rounded-full bg-white/20" />
        <span className="size-1.5 rounded-full bg-white/14" />
        <span className="size-1.5 rounded-full bg-white/10" />
        <span className="ml-2 flex min-w-0 max-w-[18rem] flex-1 items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1">
          <Lock className="size-2.5 shrink-0 text-slate-500" strokeWidth={2.4} />
          <span className="truncate text-[0.625rem] text-slate-400">
            {brandDomain(brand)}
          </span>
        </span>
      </div>
      <div className="min-h-[23rem] bg-white">{page}</div>
    </div>
  );
}
