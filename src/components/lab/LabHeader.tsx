import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { LAB_BASE, ancoras, botaoSiteOficial, labCopy, labNav } from '@/config/lab';
import { slugCategoria } from '@/lib/lab/categorias';
import { useAcervo } from '@/lib/lab/contexto';
import { cn } from '@/lib/utils';

/**
 * ══════════════════════════════════════════════════════════════════
 *  Cabeçalho do NEW WRLD LAB
 * ══════════════════════════════════════════════════════════════════
 *
 *  Navegação PRÓPRIA, independente do menu do site institucional: o
 *  visitante do LAB veio do Instagram atrás de um comando, não da
 *  home atrás de um orçamento. A única passagem entre as duas áreas
 *  é o botão "Site oficial".
 *
 *  "Categorias" é montado em tempo real a partir do acervo. Sem
 *  prompt publicado não há categoria, e o item inteiro desaparece —
 *  um menu que abre vazio é pior do que menu nenhum.
 * ══════════════════════════════════════════════════════════════════
 */
export function LabHeader() {
  const { categorias } = useAcervo();
  const { pathname, search, hash } = useLocation();
  const [rolado, setRolado] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  /* O fundo do cabeçalho só fecha depois que a página sai do topo:
     sobre a seção inicial escura ele flutua sem moldura. */
  useEffect(() => {
    const aoRolar = () => setRolado(window.scrollY > 16);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  /* Trocar de rota fecha o menu do celular. */
  useEffect(() => setMenuAberto(false), [pathname, search, hash]);

  return (
    <header
      data-site-header
      data-surface="dark"
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        rolado
          ? 'border-b border-white/8 bg-graphite/85 backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-[var(--header-h)] w-full max-w-[82rem] items-center gap-6 px-4 sm:px-6">
        {/* ── Marca ──────────────────────────────────────────────── */}
        <Link
          to={LAB_BASE}
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${labCopy.marca} ${labCopy.area} — início da biblioteca`}
        >
          <Logo variant="lockup" className="h-7 sm:h-8" decorative priority />
          <span aria-hidden="true" className="h-5 w-px bg-white/20" />
          <span className="font-display text-[0.9rem] font-semibold tracking-[0.18em] text-electric-300">
            {labCopy.area}
          </span>
        </Link>

        {/* ── Menu (desktop) ─────────────────────────────────────── */}
        <nav
          aria-label="Navegação do LAB"
          className="mx-auto hidden items-center gap-1 lg:flex"
        >
          <ItemMenu to={`${LAB_BASE}#${labNav[0].ancora}`}>
            {labNav[0].label}
          </ItemMenu>

          {categorias.length > 0 && <MenuCategorias />}

          <ItemMenu to={`${LAB_BASE}#${labNav[1].ancora}`}>
            {labNav[1].label}
          </ItemMenu>
        </nav>

        {/* ── Site oficial ───────────────────────────────────────── */}
        <a
          href={botaoSiteOficial.href}
          className="hidden h-10 shrink-0 items-center gap-1.5 rounded-full
                     border border-electric/45 bg-electric/[0.08] px-4
                     text-[0.8125rem] font-medium text-electric-200
                     transition-colors duration-300 hover:border-electric/80
                     hover:bg-electric/18 hover:text-white lg:inline-flex"
        >
          {botaoSiteOficial.label}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>

        {/* ── Abrir o menu (celular) ─────────────────────────────── */}
        <button
          type="button"
          onClick={() => setMenuAberto((v) => !v)}
          aria-expanded={menuAberto}
          aria-controls="lab-menu-movel"
          aria-label={menuAberto ? 'Fechar o menu' : 'Abrir o menu'}
          className="ml-auto grid size-10 place-items-center rounded-full
                     border border-white/10 text-soft transition-colors
                     hover:border-electric/50 lg:hidden"
        >
          {menuAberto ? (
            <X aria-hidden="true" className="size-4.5" />
          ) : (
            <Menu aria-hidden="true" className="size-4.5" />
          )}
        </button>
      </div>

      {/* ── Menu (celular) ───────────────────────────────────────── */}
      {menuAberto && (
        <div
          id="lab-menu-movel"
          className="border-t border-white/8 bg-graphite/95 backdrop-blur-xl lg:hidden"
        >
          <nav
            aria-label="Navegação do LAB"
            className="mx-auto flex w-full max-w-[82rem] flex-col gap-1 px-4 py-4 sm:px-6"
          >
            <ItemMenu to={`${LAB_BASE}#${labNav[0].ancora}`} bloco>
              {labNav[0].label}
            </ItemMenu>

            {categorias.map((categoria) => (
              <ItemMenu
                key={categoria.chave}
                to={`${LAB_BASE}?categoria=${slugCategoria(categoria.rotulo)}#${ancoras.biblioteca}`}
                bloco
              >
                <span className="text-slate-400">{categoria.rotulo}</span>
                <span className="ml-auto text-[0.75rem] text-slate-500">
                  {categoria.total}
                </span>
              </ItemMenu>
            ))}

            <ItemMenu to={`${LAB_BASE}#${labNav[1].ancora}`} bloco>
              {labNav[1].label}
            </ItemMenu>

            <a
              href={botaoSiteOficial.href}
              className="mt-2 inline-flex h-11 items-center justify-center gap-1.5
                         rounded-full border border-electric/45 bg-electric/[0.08]
                         text-[0.875rem] font-medium text-electric-200"
            >
              {botaoSiteOficial.label}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Peças do menu
   ═══════════════════════════════════════════════════════════════════ */

function ItemMenu({
  to,
  children,
  bloco = false,
}: {
  to: string;
  children: React.ReactNode;
  bloco?: boolean;
}) {
  return (
    <Link
      to={to}
      className={cn(
        'flex items-center rounded-full text-[0.875rem] font-medium',
        'text-slate-300 transition-colors duration-300 hover:text-white',
        bloco ? 'h-11 px-4 hover:bg-white/5' : 'h-9 px-3.5 hover:bg-white/5',
      )}
    >
      {children}
    </Link>
  );
}

/**
 * "Categorias" com a lista que existe agora.
 *
 * Abre no clique e no foco por teclado, e fecha ao clicar fora, ao
 * apertar Esc ou quando o foco sai do bloco — um menu que só fecha
 * com clique deixa o teclado preso.
 */
function MenuCategorias() {
  const { categorias } = useAcervo();
  const [aberto, setAberto] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aberto) return;

    const aoClicarFora = (evento: MouseEvent) => {
      if (!caixa.current?.contains(evento.target as Node)) setAberto(false);
    };
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setAberto(false);
    };

    document.addEventListener('mousedown', aoClicarFora);
    document.addEventListener('keydown', aoTeclar);
    return () => {
      document.removeEventListener('mousedown', aoClicarFora);
      document.removeEventListener('keydown', aoTeclar);
    };
  }, [aberto]);

  return (
    <div
      ref={caixa}
      className="relative"
      onBlur={(evento) => {
        if (!evento.currentTarget.contains(evento.relatedTarget as Node)) {
          setAberto(false);
        }
      }}
    >
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-haspopup="menu"
        className="flex h-9 items-center gap-1.5 rounded-full px-3.5
                   text-[0.875rem] font-medium text-slate-300
                   transition-colors duration-300 hover:bg-white/5 hover:text-white"
      >
        Categorias
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-3.5 transition-transform duration-300',
            aberto && 'rotate-180',
          )}
        />
      </button>

      {aberto && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+0.5rem)] min-w-[15rem]
                     overflow-hidden rounded-2xl border border-white/10
                     bg-surface-2/95 p-1.5 shadow-lift backdrop-blur-xl"
        >
          {categorias.map((categoria) => (
            <Link
              key={categoria.chave}
              role="menuitem"
              to={`${LAB_BASE}?categoria=${slugCategoria(categoria.rotulo)}#${ancoras.biblioteca}`}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5
                         text-[0.8125rem] text-slate-300 transition-colors
                         hover:bg-white/6 hover:text-white"
            >
              <span className="truncate">{categoria.rotulo}</span>
              <span
                className="ml-auto shrink-0 rounded-full bg-white/6 px-2 py-0.5
                               text-[0.6875rem] tabular-nums text-slate-400"
              >
                {categoria.total}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
