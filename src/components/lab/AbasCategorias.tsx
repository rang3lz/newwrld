import { LayoutGrid } from 'lucide-react';
import { labCopy } from '@/config/lab';
import type { Categoria } from '@/lib/lab/tipos';
import { cn } from '@/lib/utils';

/** Valor da aba permanente. Não é uma categoria: é a ausência de filtro. */
export const TODOS = 'todos';

type Props = {
  categorias: Categoria[];
  /** `TODOS` ou a chave de uma categoria. */
  ativa: string;
  onSelecionar: (chave: string) => void;
  total: number;
};

/**
 * ══════════════════════════════════════════════════════════════════
 *  As abas da biblioteca
 * ══════════════════════════════════════════════════════════════════
 *
 *  "Todos" é a única aba fixa. As outras vêm do acervo (ver
 *  `lib/lab/categorias.ts`) e, por construção, nenhuma delas pode
 *  estar vazia: a aba existe PORQUE há prompt publicado nela.
 *
 *  Com uma categoria só, a fileira inteira some — "Todos" e
 *  "Criação de imagens" mostrando exatamente a mesma grade não é
 *  filtro, é ruído.
 *
 *  No celular a fileira rola na horizontal, com as pontas
 *  esmaecidas (`mask-fade-x`) indicando que há mais para o lado.
 * ══════════════════════════════════════════════════════════════════
 */
export function AbasCategorias({ categorias, ativa, onSelecionar, total }: Props) {
  if (categorias.length < 2) return null;

  return (
    <div
      role="tablist"
      aria-label="Filtrar por categoria"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1
                 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                 max-sm:mask-fade-x sm:mx-0 sm:px-0"
    >
      <Aba
        ativa={ativa === TODOS}
        onClick={() => onSelecionar(TODOS)}
        contagem={total}
      >
        <LayoutGrid aria-hidden="true" className="size-3.5 shrink-0" />
        {labCopy.abaTodos}
      </Aba>

      {categorias.map((categoria) => (
        <Aba
          key={categoria.chave}
          ativa={ativa === categoria.chave}
          onClick={() => onSelecionar(categoria.chave)}
          contagem={categoria.total}
        >
          {categoria.rotulo}
        </Aba>
      ))}
    </div>
  );
}

function Aba({
  ativa,
  onClick,
  contagem,
  children,
}: {
  ativa: boolean;
  onClick: () => void;
  contagem: number;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={ativa}
      onClick={onClick}
      className={cn(
        'inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4',
        'text-[0.8125rem] font-medium whitespace-nowrap',
        'transition-[background-color,border-color,color] duration-300',
        ativa
          ? 'border border-electric bg-electric text-white'
          : 'border border-white/12 text-slate-400 hover:border-electric/40 hover:text-soft',
      )}
    >
      {children}
      <span
        className={cn(
          'tabular-nums text-[0.6875rem]',
          ativa ? 'text-white/70' : 'text-slate-500',
        )}
      >
        {contagem}
      </span>
    </button>
  );
}
