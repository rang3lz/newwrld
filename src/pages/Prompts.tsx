import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FolderDown, Search, X } from 'lucide-react';
import { CopyButton } from '@/components/prompts/CopyButton';
import { PromptCard } from '@/components/prompts/PromptCard';
import { useDocumentHead } from '@/hooks/useDocumentHead';
import {
  blocoBase,
  correcoes,
  grupos,
  promptsCopy,
  promptsMeta,
  regras,
  totalPrompts,
} from '@/data/prompts';
import { site } from '@/config/site';
import symbol from '@/assets/images/simbolo-lampada.webp';

/**
 * ══════════════════════════════════════════════════════════════════
 *  /prompts — o arquivo dos prompts das artes
 * ══════════════════════════════════════════════════════════════════
 *
 *  Página PARALELA, não página do site. A landing page é o que vai
 *  no cartão de visita; esta é bancada de trabalho: existe para abrir
 *  no celular, tocar em "copiar" e colar o comando no gerador de
 *  imagem sem procurar nada em arquivo de texto.
 *
 *  Por isso ela:
 *    · não entra no menu, no rodapé nem no sitemap;
 *    · pede `noindex` (e `robots.txt` repete o pedido, porque o meta
 *      só existe depois que o JavaScript roda);
 *    · dispensa a moldura institucional — ver a bandeira `chrome`
 *      em `App.tsx`.
 *
 *  O endereço não é secreto: quem tiver o link entra. Não há nada
 *  aqui que não possa ser visto — são comandos de imagem, não dados
 *  de cliente. Se um dia precisar de senha, aí sim vira projeto
 *  separado, com back-end.
 *
 *  Todo o conteúdo vem de `data/prompts.ts`.
 * ══════════════════════════════════════════════════════════════════
 */
export default function Prompts() {
  const [busca, setBusca] = useState('');

  useDocumentHead({
    title: promptsMeta.title,
    description: promptsMeta.description,
    path: promptsMeta.path,
    noindex: true,
  });

  /* Filtra por nome de arquivo, resumo, assunto e título do grupo —
     o grupo entra na busca para que "nfc" ache o carrossel inteiro.
     Grupo sem resultado desaparece em vez de aparecer vazio. */
  const resultado = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return grupos;

    return grupos
      .map((grupo) => {
        const grupoBate = grupo.titulo.toLowerCase().includes(termo);
        return {
          ...grupo,
          prompts: grupo.prompts.filter(
            (p) =>
              grupoBate ||
              p.arquivo.toLowerCase().includes(termo) ||
              p.resumo.toLowerCase().includes(termo) ||
              p.assunto.toLowerCase().includes(termo),
          ),
        };
      })
      .filter((grupo) => grupo.prompts.length > 0);
  }, [busca]);

  const encontrados = resultado.reduce((s, g) => s + g.prompts.length, 0);

  return (
    <div
      data-surface="dark"
      className="relative isolate min-h-dvh overflow-hidden bg-void"
    >
      {/* ── Fundo ─────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-texture opacity-40 mask-fade-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem]
                   bg-[radial-gradient(60%_60%_at_50%_0%,rgba(29,78,216,0.22),transparent_72%)]"
      />

      <div className="relative mx-auto w-full max-w-[52rem] px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        {/* ── Volta para o site ──────────────────────────────────── */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[0.8125rem] text-slate-500
                     transition-colors hover:text-electric-200"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          <span>Voltar ao site</span>
        </Link>

        {/* ── Cabeçalho ──────────────────────────────────────────── */}
        <header className="mt-9">
          <div className="flex items-center gap-3">
            <img
              src={symbol}
              alt=""
              aria-hidden="true"
              width={420}
              height={661}
              className="h-5 w-auto select-none opacity-90
                         [filter:drop-shadow(0_0_14px_rgba(37,99,235,0.6))]"
            />
            <span className="text-eyebrow font-medium uppercase text-slate-400">
              {site.name} · {promptsCopy.eyebrow}
            </span>
          </div>

          <h1 className="mt-5 font-display text-h1 font-bold">
            <span className="text-soft">{promptsCopy.headlineLead}</span>{' '}
            <span className="text-gradient">{promptsCopy.headlineAccent}</span>
          </h1>

          <p className="mt-5 max-w-[34rem] text-lead text-slate-400">
            {promptsCopy.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8125rem] text-slate-500">
            <span className="inline-flex items-center gap-2">
              <FolderDown aria-hidden="true" className="size-3.5" />
              Salvar em{' '}
              <code className="rounded bg-white/6 px-1.5 py-0.5 font-mono text-electric-300">
                {promptsCopy.destino}
              </code>
            </span>
            <span>{totalPrompts} prompts</span>
          </div>
        </header>

        <div className="hairline mt-10 opacity-70" />

        {/* ── O bloco base ────────────────────────────────────────
            Fica no topo, sozinho, porque é a parte que não muda. Os
            botões dos cartões já o colam na frente do assunto — ele
            está aqui para ser lido e ajustado, não copiado à mão. */}
        <section className="mt-10">
          <h2 className="font-display text-h3 font-semibold text-soft">
            O bloco base
          </h2>
          <p className="mt-2 max-w-[36rem] text-[0.9rem] leading-relaxed text-slate-400">
            Vai na frente de todo prompt — e já vai, quando você usa o botão de
            copiar de cada cena. É ele que mantém as peças parecendo uma
            família.
          </p>

          <div className="mt-4 rounded-card border border-electric/25 bg-electric/[0.05] p-5 sm:p-6">
            <pre
              className="overflow-x-auto whitespace-pre-wrap break-words font-mono
                         text-[0.8125rem] leading-[1.65] text-slate-200"
            >
              {blocoBase}
            </pre>
            <div className="mt-4">
              <CopyButton value={blocoBase} tone="ghost">
                Copiar só o bloco base
              </CopyButton>
            </div>
          </div>
        </section>

        {/* ── Busca ──────────────────────────────────────────────── */}
        <section className="mt-12">
          <label className="relative block">
            <span className="sr-only">Buscar prompt</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500"
            />
            {/* `text`, e não `search`: o Chrome desenha um "✕" próprio
                no campo de busca, que apareceria ao lado do nosso. */}
            <input
              type="text"
              inputMode="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por cena, arquivo ou carrossel…"
              className="h-12 w-full rounded-full border border-white/10 bg-white/[0.03]
                         pl-11 pr-11 text-[0.9rem] text-soft placeholder:text-slate-500
                         transition-colors focus:border-electric/60 focus:outline-none"
            />
            {busca && (
              <button
                type="button"
                onClick={() => setBusca('')}
                aria-label="Limpar busca"
                className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center
                           rounded-full text-slate-500 transition-colors
                           hover:bg-white/8 hover:text-soft"
              >
                <X aria-hidden="true" className="size-3.5" />
              </button>
            )}
          </label>

          {busca && (
            <p
              aria-live="polite"
              className="mt-3 pl-1 text-[0.8125rem] text-slate-500"
            >
              {encontrados === 0
                ? 'Nenhum prompt com esse termo.'
                : `${encontrados} ${encontrados === 1 ? 'prompt' : 'prompts'}.`}
            </p>
          )}
        </section>

        {/* ── Os prompts, por carrossel ──────────────────────────── */}
        {resultado.map((grupo) => (
          <section key={grupo.id} className="mt-12">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-h3 font-semibold text-soft">
                {grupo.titulo}
              </h2>
              <span className="shrink-0 text-[0.78rem] tabular-nums text-slate-500">
                {grupo.prompts.length}
              </span>
            </div>
            <p className="mt-2 max-w-[36rem] text-[0.875rem] leading-relaxed text-slate-500">
              {grupo.contexto}
            </p>

            <ul className="mt-5 flex flex-col gap-4">
              {grupo.prompts.map((prompt) => (
                <PromptCard key={prompt.id} prompt={prompt} />
              ))}
            </ul>
          </section>
        ))}

        <div className="hairline mt-16 opacity-70" />

        {/* ── As regras ──────────────────────────────────────────── */}
        <section className="mt-12">
          <h2 className="font-display text-h3 font-semibold text-soft">
            As cinco regras que não mudam
          </h2>
          <ol className="mt-5 flex flex-col gap-4">
            {regras.map((regra, i) => (
              <li
                key={regra.titulo}
                className="flex gap-4 rounded-card border border-white/8 bg-white/[0.022] p-5"
              >
                <span className="shrink-0 font-display text-[0.9rem] font-semibold tabular-nums text-electric-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-display text-[0.95rem] font-semibold text-soft">
                    {regra.titulo}
                  </p>
                  <p className="mt-1.5 text-[0.875rem] leading-relaxed text-slate-400">
                    {regra.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Correções ──────────────────────────────────────────── */}
        <section className="mt-12">
          <h2 className="font-display text-h3 font-semibold text-soft">
            Se a imagem sair errada
          </h2>
          <p className="mt-2 max-w-[36rem] text-[0.875rem] leading-relaxed text-slate-500">
            Não comece de novo: peça o ajuste na mesma conversa. Copie o pedido
            e mande.
          </p>

          <ul className="mt-5 flex flex-col gap-3">
            {correcoes.map((item) => (
              <li
                key={item.problema}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3
                           rounded-card border border-white/8 bg-white/[0.022] p-4 sm:p-5"
              >
                <div className="min-w-0">
                  <p className="text-[0.875rem] font-medium text-soft">
                    {item.problema}
                  </p>
                  <p className="mt-1 font-mono text-[0.78rem] leading-relaxed text-slate-400">
                    “{item.pedido}”
                  </p>
                </div>
                <CopyButton value={item.pedido} tone="ghost" className="shrink-0">
                  Copiar
                </CopyButton>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Rodapé ─────────────────────────────────────────────── */}
        <footer className="mt-16 text-center">
          <div className="hairline mx-auto max-w-[15rem] opacity-70" />
          <p className="mt-6 text-[0.78rem] text-slate-500">
            {promptsCopy.nota}
          </p>
        </footer>
      </div>
    </div>
  );
}
