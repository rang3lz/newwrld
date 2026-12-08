import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Instagram } from 'lucide-react';
import { BotaoCompartilhar, BotaoCopiar } from '@/components/lab/AcoesPrompt';
import { Capa } from '@/components/lab/Capa';
import { LAB_BASE, caminhoPrompt, labCopy } from '@/config/lab';
import { absoluteUrl, site } from '@/config/site';
import { useAcervo } from '@/lib/lab/contexto';
import { EASE } from '@/lib/motion';
import { useDocumentHead } from '@/hooks/useDocumentHead';

/**
 * ══════════════════════════════════════════════════════════════════
 *  /prompts/nw001 — a página de um prompt
 * ══════════════════════════════════════════════════════════════════
 *
 *  Endereço próprio por prompt, formado pelo código em minúsculas.
 *  É o link que se cola na legenda do carrossel e o que o botão
 *  "Compartilhar" entrega.
 *
 *  O COMANDO É RENDERIZADO EM <pre>, e isso não é estética: toda
 *  quebra de linha e todo recuo fazem parte da instrução. Em <p> o
 *  HTML colapsaria os espaços e o molde de cinco linhas chegaria
 *  como um parágrafo corrido — e seria esse texto errado que a
 *  pessoa copiaria, já que o botão copia exatamente o que está
 *  cadastrado.
 *
 *  Cada bloco opcional só existe se tiver conteúdo: um prompt sem
 *  instruções não mostra um título "Instruções" seguido de nada.
 * ══════════════════════════════════════════════════════════════════
 */
export default function PaginaPrompt() {
  const { codigo = '' } = useParams();
  const { prompts, carregando } = useAcervo();

  const prompt = useMemo(
    () => prompts.find((p) => p.codigo.toLowerCase() === codigo.toLowerCase()),
    [prompts, codigo],
  );

  const url = prompt ? absoluteUrl(caminhoPrompt(prompt.codigo)) : '';

  /* og:image exige endereço absoluto. A capa pode vir das duas
     formas: URL inteira, quando foi enviada ao Storage do Supabase
     pelo painel, ou caminho do próprio site (`/lab/…`), quando é um
     arquivo que nasceu com o projeto. */
  const capaAbsoluta = prompt?.capa
    ? /^https?:\/\//.test(prompt.capa)
      ? prompt.capa
      : absoluteUrl(prompt.capa)
    : undefined;

  useDocumentHead({
    title: prompt
      ? `${prompt.codigo} · ${prompt.titulo} — ${site.name} LAB`
      : `Prompt não encontrado — ${site.name} LAB`,
    description: prompt?.descricao || undefined,
    path: prompt ? caminhoPrompt(prompt.codigo) : undefined,
    image: capaAbsoluta,
    /* Página de código inexistente não deve entrar no índice. */
    noindex: !prompt,
  });

  if (carregando) {
    return (
      <div className="grid min-h-[70dvh] place-items-center">
        <span
          role="status"
          aria-label="Carregando o prompt"
          className="size-6 animate-spin rounded-full border-2 border-white/10 border-t-electric-300"
        />
      </div>
    );
  }

  if (!prompt) return <NaoEncontrado codigo={codigo} />;

  return (
    <article
      data-surface="dark"
      className="relative isolate overflow-hidden bg-void pb-section pt-[calc(var(--header-h)+2rem)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem]
                   bg-[radial-gradient(60%_60%_at_50%_0%,rgba(29,78,216,0.2),transparent_72%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE }}
        className="relative mx-auto w-full max-w-[52rem] px-4 sm:px-6"
      >
        <Link
          to={LAB_BASE}
          className="inline-flex items-center gap-2 text-[0.8125rem] text-slate-400
                     transition-colors hover:text-electric-200"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Voltar para a biblioteca
        </Link>

        {/* ── Identificação ────────────────────────────────────── */}
        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.75rem]">
          <span className="rounded-full border border-electric/40 bg-electric/[0.08] px-2.5 py-1 font-mono font-semibold tracking-[0.1em] text-electric-200">
            {prompt.codigo}
          </span>
          {prompt.categoria && (
            <span className="text-slate-400">{prompt.categoria}</span>
          )}
          {prompt.ferramenta && (
            <>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span className="text-slate-400">Feito para {prompt.ferramenta}</span>
            </>
          )}
        </div>

        <h1 className="mt-4 font-display text-h2 font-bold text-soft">
          {prompt.titulo}
        </h1>

        {prompt.descricao && (
          <p className="mt-4 text-lead text-slate-400">{prompt.descricao}</p>
        )}

        {/* ── Capa ─────────────────────────────────────────────────
            16:10, o mesmo quadro do card da biblioteca. Quando a capa
            é o cartaz do carrossel de origem, o título gravado nela
            chega às bordas: um segundo recorte, mais fechado, comeria
            justamente a linha que identifica o post. */}
        <Capa
          src={prompt.capa}
          codigo={prompt.codigo}
          titulo={prompt.titulo}
          prioritaria
          className="mt-9 aspect-[16/10] w-full rounded-card border border-white/10"
        />

        {/* ── Resultado esperado ───────────────────────────────── */}
        {prompt.resultado && (
          <Bloco titulo="Resultado esperado">
            <p className="text-[0.9375rem] leading-relaxed text-slate-300">
              {prompt.resultado}
            </p>
          </Bloco>
        )}

        {/* ── Instruções ───────────────────────────────────────── */}
        {prompt.instrucoes && (
          <Bloco titulo="Como usar">
            <p className="whitespace-pre-line text-[0.9375rem] leading-relaxed text-slate-300">
              {prompt.instrucoes}
            </p>
          </Bloco>
        )}

        {/* ── O comando ────────────────────────────────────────── */}
        <section className="mt-10">
          <h2 className="font-display text-[1.0625rem] font-semibold text-soft">
            O prompt
          </h2>

          <div className="mt-4 overflow-hidden rounded-card border border-electric/25 bg-electric/[0.04]">
            <pre className="overflow-x-auto whitespace-pre-wrap break-words p-5 font-mono text-[0.84rem] leading-[1.7] text-slate-200 sm:p-6">
              {prompt.texto}
            </pre>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <BotaoCopiar texto={prompt.texto} />
            <BotaoCompartilhar url={url} titulo={prompt.titulo} />
          </div>
        </section>

        {/* ── Imagens do resultado ─────────────────────────────── */}
        {prompt.imagens.length > 0 && (
          <Bloco titulo="Resultados">
            <ul className="grid gap-4 sm:grid-cols-2">
              {prompt.imagens.map((imagem, indice) => (
                <li
                  key={imagem}
                  className="overflow-hidden rounded-card border border-white/10"
                >
                  <img
                    src={imagem}
                    alt={`Resultado ${indice + 1} do prompt ${prompt.codigo}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </li>
              ))}
            </ul>
          </Bloco>
        )}

        {/* ── Publicação de origem ─────────────────────────────── */}
        {prompt.instagram && (
          <div className="mt-10 rounded-card border border-white/10 bg-white/[0.025] p-5 sm:p-6">
            <p className="text-[0.875rem] text-slate-400">
              Este prompt foi apresentado em um carrossel no Instagram.
            </p>
            <a
              href={prompt.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-full
                         border border-electric/45 bg-electric/[0.08] px-4
                         text-[0.8125rem] font-medium text-electric-200
                         transition-colors hover:border-electric/80 hover:text-white"
            >
              <Instagram aria-hidden="true" className="size-3.5" />
              Ver a publicação
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        )}
      </motion.div>
    </article>
  );
}

function Bloco({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-[1.0625rem] font-semibold text-soft">
        {titulo}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

/** Código que não existe, foi excluído ou está como rascunho. */
function NaoEncontrado({ codigo }: { codigo: string }) {
  return (
    <div
      data-surface="dark"
      className="grid min-h-[70dvh] place-items-center bg-void px-4 pt-[var(--header-h)]"
    >
      <div className="max-w-[30rem] text-center">
        <p className="font-mono text-[0.8125rem] uppercase tracking-[0.2em] text-electric-300">
          {codigo.toUpperCase() || '—'}
        </p>
        <h1 className="mt-4 font-display text-h2 font-bold text-soft">
          Este prompt não está publicado.
        </h1>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-slate-400">
          O código pode estar escrito de outro jeito, ou o conteúdo ainda não foi ao
          ar. Veja o que já está na biblioteca.
        </p>
        <Link
          to={LAB_BASE}
          className="mt-7 inline-flex h-11 items-center rounded-full bg-electric
                     px-5 text-[0.875rem] font-medium text-white
                     transition-colors hover:bg-electric-600"
        >
          {labCopy.bibliotecaTitulo}
        </Link>
      </div>
    </div>
  );
}
