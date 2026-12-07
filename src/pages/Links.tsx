import { motion } from 'framer-motion';
import { LinksBackdrop } from '@/components/links/LinksBackdrop';
import { LinkCard } from '@/components/links/LinkCard';
import { useDocumentHead } from '@/hooks/useDocumentHead';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { linkItems, linksCopy, linksMeta } from '@/config/links';
import { site } from '@/config/site';
import lockup from '@/assets/images/logo-lockup-alt.webp';
import symbol from '@/assets/images/simbolo-lampada.webp';

/**
 * ══════════════════════════════════════════════════════════════════
 *  /links — a página do link da bio
 * ══════════════════════════════════════════════════════════════════
 *
 *  Alternativa própria ao Linktree. Não é uma página do site: é uma
 *  PORTA DE ENTRADA. O visitante chega do Instagram, decide como
 *  quer falar com a empresa e sai em um toque — por isso não há
 *  menu, rodapé institucional nem rolagem obrigatória.
 *
 *  O que ela compartilha com o site é só o que precisa ser idêntico:
 *  a logo original (arquivo, nunca redesenhada), as cores e a
 *  tipografia do sistema de design em `styles/index.css`.
 *
 *  Conteúdo e destinos vêm inteiros de `config/links.ts`. Nenhum
 *  número de telefone ou perfil é escrito neste arquivo.
 * ══════════════════════════════════════════════════════════════════
 */
export default function Links() {
  const reduced = useReducedMotion();

  useDocumentHead({
    title: linksMeta.title,
    description: linksMeta.description,
    path: linksMeta.path,
  });

  /** Entrada vertical padrão da página, com atraso em cascata. */
  const enter = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  const year = new Date().getFullYear();

  return (
    <div
      data-surface="dark"
      className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-void"
    >
      <LinksBackdrop />

      {/* A medida é estreita de propósito: a página nasce no celular,
          e no desktop ela continua sendo uma coluna — não um site. */}
      <div className="relative mx-auto flex w-full max-w-[33rem] flex-1 flex-col px-4 pb-10 pt-14 sm:px-7 sm:pb-14 sm:pt-20">
        <header className="text-center">
          {/* ── Logo oficial ────────────────────────────────────────
              Arquivo original com fundo transparente, apenas
              redimensionado. O brilho é uma camada SEPARADA atrás
              dela: o desenho da marca não recebe filtro nenhum. */}
          <motion.div
            className="relative mx-auto w-fit"
            initial={reduced ? undefined : { opacity: 0, y: 14, scale: 0.94 }}
            animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -z-10 h-[9rem] w-[22rem] max-w-[90vw]
                         -translate-x-1/2 -translate-y-1/2 rounded-full
                         bg-[radial-gradient(closest-side,rgba(37,99,235,0.42),transparent_72%)]
                         blur-2xl"
              animate={reduced ? undefined : { opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <img
              src={lockup}
              alt={site.name}
              width={800}
              height={437}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="h-auto w-[15rem] select-none object-contain sm:w-[17.5rem]"
            />
          </motion.div>

          {/* ── Título ──────────────────────────────────────────── */}
          <motion.h1
            {...enter(0.18)}
            className="mt-8 font-display text-[clamp(2rem,9vw,2.9rem)] font-extrabold
                       leading-[1.05] tracking-[-0.03em]"
          >
            <span className="text-soft">{linksCopy.headlineLead}</span>{' '}
            <span className="text-gradient">{linksCopy.headlineAccent}</span>
          </motion.h1>

          {/* ── Descrição ───────────────────────────────────────── */}
          <motion.p
            {...enter(0.26)}
            className="mx-auto mt-5 max-w-[26rem] text-pretty text-[0.975rem]
                       leading-[1.7] text-slate-400 sm:text-lead"
          >
            {linksCopy.description}
          </motion.p>

          {/* ── Chamada para a lista ────────────────────────────── */}
          <motion.div
            {...enter(0.36)}
            className="mt-9 flex items-center gap-4"
            aria-hidden="true"
          >
            <span className="hairline flex-1" />
            <span
              className="max-w-[17rem] text-center text-[0.65rem] font-semibold
                             uppercase leading-[1.6] tracking-[0.24em] text-slate-300"
            >
              {linksCopy.eyebrow}
            </span>
            <span className="hairline flex-1" />
          </motion.div>
        </header>

        {/* ── Botões ───────────────────────────────────────────────
            Lista de verdade: leitores de tela anunciam "4 itens" e o
            visitante sabe quantas opções existem antes de percorrer. */}
        <nav aria-label={`Canais de contato da ${site.name}`} className="mt-7">
          <ul className="flex flex-col gap-3.5 sm:gap-4">
            {linkItems.map((item, index) => (
              <LinkCard key={item.id} item={item} index={index} />
            ))}
          </ul>
        </nav>

        {/* ── Rodapé ─────────────────────────────────────────────── */}
        <motion.footer
          {...enter(0.55 + linkItems.length * 0.09)}
          className="mt-auto pt-16 text-center"
        >
          {/* Símbolo isolado da lâmpada como assinatura visual. */}
          <img
            src={symbol}
            alt=""
            aria-hidden="true"
            width={420}
            height={661}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="mx-auto h-12 w-auto select-none opacity-55
                       [filter:drop-shadow(0_0_18px_rgba(37,99,235,0.55))]"
          />

          <div className="hairline mx-auto mt-6 max-w-[15rem] opacity-70" />

          <p className="mt-6 text-[0.63rem] font-semibold uppercase tracking-[0.3em] text-slate-400">
            {linksCopy.signature}
          </p>

          <p className="mt-4 text-xs text-slate-500">
            © {year} {site.name}. Todos os direitos reservados.
          </p>
        </motion.footer>
      </div>
    </div>
  );
}
