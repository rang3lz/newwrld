import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { CopyButton } from '@/components/prompts/CopyButton';
import { LeadGate } from '@/components/prompts/LeadGate';
import { PromptCard } from '@/components/prompts/PromptCard';
import { useDocumentHead } from '@/hooks/useDocumentHead';
import { EASE } from '@/lib/motion';
import {
  chaveCadastro,
  dataPorExtenso,
  postagens,
  promptsCopy,
  promptsMeta,
  totalPrompts,
} from '@/data/prompts';
import { instagram } from '@/config/links';
import { site } from '@/config/site';
import symbol from '@/assets/images/simbolo-lampada.webp';

/**
 * ══════════════════════════════════════════════════════════════════
 *  /prompts — o material dos carrosséis
 * ══════════════════════════════════════════════════════════════════
 *
 *  Página PARALELA, não página do site. A landing page é o que vai
 *  no cartão de visita; esta é a entrega do "comenta PROMPT": o
 *  seguidor recebe o link, se cadastra e leva o material na hora.
 *
 *  Por isso ela:
 *    · não entra no menu, no rodapé nem no sitemap;
 *    · pede `noindex` (e o `robots.txt` repete o pedido, porque o
 *      meta só existe depois que o JavaScript roda);
 *    · dispensa a moldura institucional — ver a bandeira `chrome`
 *      em `App.tsx`.
 *
 *  Fora do Google, mas aberta a quem tem o link: o cadastro capta,
 *  não protege. Ver o comentário em `LeadGate.tsx`.
 *
 *  Todo o conteúdo vem de `data/prompts.ts`.
 * ══════════════════════════════════════════════════════════════════
 */
export default function Prompts() {
  const [liberado, setLiberado] = useState<boolean | null>(null);
  const [busca, setBusca] = useState('');

  useDocumentHead({
    title: promptsMeta.title,
    description: promptsMeta.description,
    path: promptsMeta.path,
    noindex: true,
  });

  /* Quem já se cadastrou não preenche de novo. O estado começa
     `null` — "ainda não sei" — para que a página não pisque o
     cadastro antes de ler o registro do navegador. */
  useEffect(() => {
    let registrado = false;
    try {
      registrado = Boolean(window.localStorage.getItem(chaveCadastro));
    } catch {
      /* Navegação privada: segue pedindo o cadastro. */
    }
    setLiberado(registrado);
  }, []);

  /* Busca por título da postagem, da técnica ou pelo texto do
     prompt. Postagem sem resultado desaparece em vez de aparecer
     vazia. */
  const resultado = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return postagens;

    return postagens
      .map((post) => {
        const postBate =
          post.titulo.toLowerCase().includes(termo) ||
          post.resumo.toLowerCase().includes(termo);
        return {
          ...post,
          prompts: post.prompts.filter(
            (p) =>
              postBate ||
              p.titulo.toLowerCase().includes(termo) ||
              p.quando.toLowerCase().includes(termo) ||
              p.texto.toLowerCase().includes(termo),
          ),
        };
      })
      .filter((post) => post.prompts.length > 0);
  }, [busca]);

  const encontrados = resultado.reduce((s, p) => s + p.prompts.length, 0);

  /* Enquanto o registro do navegador não foi lido, nada é pintado:
     é um piscar de olhos, e evita mostrar o cadastro a quem já o
     preencheu. */
  if (liberado === null) {
    return <div className="min-h-dvh bg-void" />;
  }

  if (!liberado) {
    return (
      <div
        data-surface="dark"
        className="relative isolate min-h-dvh overflow-hidden bg-void"
      >
        <Fundo />
        <div className="relative">
          <LeadGate onLiberar={() => setLiberado(true)} />
        </div>
      </div>
    );
  }

  return (
    <div
      data-surface="dark"
      className="relative isolate min-h-dvh overflow-hidden bg-void"
    >
      <Fundo />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative mx-auto w-full max-w-[46rem] px-4 pb-24 pt-12 sm:px-6 sm:pt-16"
      >
        {/* ── Cabeçalho ──────────────────────────────────────────── */}
        <header>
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
            {promptsCopy.descricao}
          </p>
        </header>

        {/* ── Busca ──────────────────────────────────────────────
            Só aparece quando há material suficiente para procurar
            dentro: com um punhado de prompts na tela, um campo de
            busca é mobília. */}
        {totalPrompts > 8 && (
          <section className="mt-10">
            <label className="relative block">
              <span className="sr-only">Buscar prompt</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500"
              />
              {/* `text`, e não `search`: o Chrome desenha um "✕"
                  próprio no campo de busca, que apareceria ao lado
                  do nosso. */}
              <input
                type="text"
                inputMode="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por técnica, post ou palavra do prompt…"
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
        )}

        {/* ── As postagens ───────────────────────────────────────── */}
        {resultado.map((post) => (
          <section key={post.id} className="mt-12">
            <div className="hairline opacity-70" />

            <p className="mt-8 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-electric-300">
              {dataPorExtenso(post.data)}
            </p>
            <h2 className="mt-3 font-display text-h2 font-bold text-soft">
              {post.titulo}
            </h2>
            <p className="mt-3 max-w-[34rem] text-[0.9375rem] leading-relaxed text-slate-400">
              {post.resumo}
            </p>

            <ul className="mt-7 flex flex-col gap-4">
              {post.prompts.map((prompt) => (
                <PromptCard key={prompt.id} prompt={prompt} />
              ))}
            </ul>

            {/* ── Fecho: o molde, quando houver ────────────────── */}
            {post.fecho && (
              <div className="mt-6 rounded-card border border-electric/25 bg-electric/[0.05] p-5 sm:p-6">
                <p className="font-display text-[0.95rem] font-semibold text-soft">
                  {post.fecho.titulo}
                </p>
                <pre
                  className="mt-4 overflow-x-auto whitespace-pre-wrap break-words
                             font-mono text-[0.8125rem] leading-[1.65] text-slate-200"
                >
                  {post.fecho.texto}
                </pre>
                <div className="mt-4">
                  <CopyButton value={post.fecho.texto} tone="ghost">
                    Copiar o molde
                  </CopyButton>
                </div>
              </div>
            )}
          </section>
        ))}

        {/* ── Quando ainda não há nada publicado ─────────────────── */}
        {postagens.length === 0 && (
          <div className="mt-12 rounded-card border border-white/8 bg-white/[0.022] p-8 text-center">
            <p className="text-[0.9375rem] leading-relaxed text-slate-400">
              {promptsCopy.vazio}
            </p>
          </div>
        )}

        {/* ── Rodapé ─────────────────────────────────────────────── */}
        <footer className="mt-16 text-center">
          <div className="hairline mx-auto max-w-[15rem] opacity-70" />

          <p className="mt-7 text-[0.875rem] leading-relaxed text-slate-400">
            Prompt novo a cada carrossel.{' '}
            {instagram.url ? (
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-electric-200 underline underline-offset-4
                           transition-colors hover:text-electric-100"
              >
                Acompanhe no {instagram.handle}
              </a>
            ) : (
              'Acompanhe o perfil.'
            )}
          </p>

          <p className="mt-6 text-[0.63rem] font-semibold uppercase tracking-[0.3em] text-slate-500">
            {promptsCopy.assinatura}
          </p>
        </footer>
      </motion.div>
    </div>
  );
}

/** Grade técnica e o halo azul do topo — o cenário das duas telas. */
function Fundo() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-texture opacity-40 mask-fade-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem]
                   bg-[radial-gradient(60%_60%_at_50%_0%,rgba(29,78,216,0.22),transparent_72%)]"
      />
    </>
  );
}
