import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AbasCategorias, TODOS } from '@/components/lab/AbasCategorias';
import { CardPrompt } from '@/components/lab/CardPrompt';
import { LabHero } from '@/components/lab/LabHero';
import { ancoras, labCopy, labMeta } from '@/config/lab';
import { instagram } from '@/config/links';
import { useAcervo } from '@/lib/lab/contexto';
import { chaveCategoria, slugCategoria } from '@/lib/lab/categorias';
import type { PromptLab } from '@/lib/lab/tipos';
import { useDocumentHead } from '@/hooks/useDocumentHead';

/**
 * ══════════════════════════════════════════════════════════════════
 *  /prompts — a biblioteca do NEW WRLD LAB
 * ══════════════════════════════════════════════════════════════════
 *
 *  Uma tela, três faixas: a seção inicial escura com a busca, a
 *  biblioteca sobre branco suave e o "sobre" de volta no escuro.
 *
 *  A CATEGORIA ATIVA VIVE NO ENDEREÇO (?categoria=…), não num
 *  estado solto. Assim o menu "Categorias" do cabeçalho funciona de
 *  qualquer página do LAB, o botão "voltar" do navegador desfaz o
 *  filtro e um link com filtro pode ser compartilhado.
 *
 *  A BUSCA, ao contrário, é estado de tela: é digitação em curso,
 *  não um lugar onde se está. Pôr cada tecla no histórico entupiria
 *  o botão "voltar".
 * ══════════════════════════════════════════════════════════════════
 */
export default function Biblioteca() {
  const { prompts, categorias, carregando } = useAcervo();
  const [parametros, setParametros] = useSearchParams();
  const [busca, setBusca] = useState('');

  useDocumentHead({
    title: labMeta.title,
    description: labMeta.description,
    path: labMeta.path,
  });

  /* O endereço guarda o SLUG da categoria; a comparação é feita pela
     chave. Slug de categoria que não existe mais — porque o último
     prompt dela foi despublicado — volta a valer como "Todos", sem
     erro e sem tela vazia. */
  const slugAtivo = parametros.get('categoria') ?? '';
  const categoriaAtiva = useMemo(() => {
    const achada = categorias.find((c) => slugCategoria(c.rotulo) === slugAtivo);
    return achada?.chave ?? TODOS;
  }, [categorias, slugAtivo]);

  const selecionarCategoria = useCallback(
    (chave: string) => {
      const proximos = new URLSearchParams(parametros);
      if (chave === TODOS) {
        proximos.delete('categoria');
      } else {
        const alvo = categorias.find((c) => c.chave === chave);
        if (alvo) proximos.set('categoria', slugCategoria(alvo.rotulo));
      }
      /* `replace`: trocar de aba é refinar a mesma consulta, não
         navegar — não deve empilhar no histórico. */
      setParametros(proximos, { replace: true });
    },
    [parametros, categorias, setParametros],
  );

  const visiveis = useMemo(
    () => filtrar(prompts, categoriaAtiva, busca),
    [prompts, categoriaAtiva, busca],
  );

  const limpar = useCallback(() => {
    setBusca('');
    selecionarCategoria(TODOS);
  }, [selecionarCategoria]);

  /** Biblioteca sem nada publicado ≠ filtro sem resultado. */
  const acervoVazio = !carregando && prompts.length === 0;

  return (
    <>
      <LabHero busca={busca} onBuscar={setBusca} />

      {/* ══ A BIBLIOTECA ══════════════════════════════════════════ */}
      {/* O corte entre o escuro e o branco é SECO, não degradê.
          As seções do site institucional desbotam de um fundo ao
          outro porque se alternam ao longo da página; aqui há uma
          troca só, e ela é o gesto de design da tela — a biblioteca
          chega como luz acesa.

          As duas variáveis de emenda zeram o gradiente que
          `section[data-surface="light"]` aplicaria. Vão no atributo
          `style`, e não numa classe: a regra do design system não
          está em `@layer`, então ela vence qualquer utilitário do
          Tailwind, que está. */}
      <section
        id={ancoras.biblioteca}
        data-surface="light"
        style={
          {
            '--seam-top': 'var(--surface-bg)',
            '--seam-bottom': 'var(--surface-bg)',
          } as React.CSSProperties
        }
        className="scroll-mt-[var(--header-h)] py-section"
      >
        <div className="mx-auto w-full max-w-[82rem] px-4 sm:px-6">
          <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div className="max-w-[34rem]">
              <h2 className="flex flex-wrap items-center gap-4 font-display text-h2 font-bold text-soft">
                {labCopy.bibliotecaTitulo}
                <span
                  aria-hidden="true"
                  className="h-[3px] w-12 rounded-full bg-electric"
                />
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate-400">
                {labCopy.bibliotecaDescricao}
              </p>
            </div>

            {!acervoVazio && !carregando && (
              <p className="text-[0.8125rem] tabular-nums text-slate-500">
                {visiveis.length} {visiveis.length === 1 ? 'prompt' : 'prompts'}
                {visiveis.length !== prompts.length && ` de ${prompts.length}`}
              </p>
            )}
          </header>

          {/* ── Abas ─────────────────────────────────────────────── */}
          {!acervoVazio && (
            <div className="mt-8">
              <AbasCategorias
                categorias={categorias}
                ativa={categoriaAtiva}
                onSelecionar={selecionarCategoria}
                total={prompts.length}
              />
            </div>
          )}

          {/* ── Grade ────────────────────────────────────────────── */}
          <div className="mt-8">
            {carregando ? (
              <Esqueleto />
            ) : acervoVazio ? (
              <Recado texto={labCopy.vazio} />
            ) : visiveis.length === 0 ? (
              <Recado texto={labCopy.semResultado} onLimpar={limpar} />
            ) : (
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visiveis.map((prompt, indice) => (
                  <CardPrompt key={prompt.id} prompt={prompt} indice={indice} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* ══ SOBRE ════════════════════════════════════════════════ */}
      <section
        id={ancoras.sobre}
        data-surface="dark"
        className="relative isolate scroll-mt-[var(--header-h)] overflow-hidden bg-void py-section"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid-texture opacity-30"
        />
        <div className="relative mx-auto w-full max-w-[46rem] px-4 text-center sm:px-6">
          <h2 className="font-display text-h2 font-bold text-soft">
            {labCopy.sobreTitulo}
          </h2>
          <p className="mx-auto mt-5 max-w-[38rem] text-[0.9375rem] leading-relaxed text-slate-400">
            {labCopy.sobreTexto}
          </p>

          {instagram.url && (
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-11 items-center rounded-full border
                         border-electric/45 bg-electric/[0.08] px-5 text-[0.875rem]
                         font-medium text-electric-200 transition-colors
                         hover:border-electric/80 hover:bg-electric/18 hover:text-white"
            >
              Acompanhe {instagram.handle}
            </a>
          )}
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Filtro
   ═══════════════════════════════════════════════════════════════════ */

/** Tira acento e caixa, para "programacao" encontrar "Programação". */
function normalizar(valor: string): string {
  return valor.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/**
 * Aplica categoria e busca, nesta ordem.
 *
 * A busca varre código, título, descrição, categoria, ferramenta e o
 * próprio texto do comando — quem lembra de uma palavra que estava
 * dentro do prompt consegue achá-lo por ela.
 */
function filtrar(
  prompts: PromptLab[],
  categoria: string,
  busca: string,
): PromptLab[] {
  const porCategoria =
    categoria === TODOS
      ? prompts
      : prompts.filter((p) => chaveCategoria(p.categoria) === categoria);

  const termo = normalizar(busca.trim());
  if (!termo) return porCategoria;

  return porCategoria.filter((p) =>
    normalizar(
      [p.codigo, p.titulo, p.descricao, p.categoria, p.ferramenta, p.texto].join(
        ' \u0000 ',
      ),
    ).includes(termo),
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Estados sem grade
   ═══════════════════════════════════════════════════════════════════ */

function Recado({ texto, onLimpar }: { texto: string; onLimpar?: () => void }) {
  return (
    <div className="rounded-card border border-white/10 bg-void px-6 py-16 text-center">
      <p className="mx-auto max-w-[28rem] text-[0.9375rem] leading-relaxed text-slate-400">
        {texto}
      </p>
      {onLimpar && (
        <button
          type="button"
          onClick={onLimpar}
          className="mt-6 inline-flex h-10 items-center rounded-full border
                     border-white/12 px-4 text-[0.8125rem] font-medium text-slate-300
                     transition-colors hover:border-electric/50 hover:text-soft"
        >
          {labCopy.semResultadoAcao}
        </button>
      )}
    </div>
  );
}

/** Três silhuetas de card enquanto o banco responde. */
function Esqueleto() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <li
          key={i}
          className="overflow-hidden rounded-card border border-white/10 bg-void"
        >
          <div className="aspect-[16/10] w-full animate-pulse bg-white/6" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-20 animate-pulse rounded-full bg-white/6" />
            <div className="h-4 w-3/4 animate-pulse rounded-full bg-white/6" />
            <div className="h-3 w-full animate-pulse rounded-full bg-white/6" />
          </div>
        </li>
      ))}
    </ul>
  );
}
