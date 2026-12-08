import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BotaoCopiar } from '@/components/lab/AcoesPrompt';
import { Capa } from '@/components/lab/Capa';
import { caminhoPrompt, labCopy } from '@/config/lab';
import { EASE } from '@/lib/motion';
import type { PromptLab } from '@/lib/lab/tipos';

/**
 * ══════════════════════════════════════════════════════════════════
 *  O card de um prompt na biblioteca
 * ══════════════════════════════════════════════════════════════════
 *
 *  Altura uniforme na linha: a descrição ocupa o espaço que sobra e
 *  a barra de ações fica colada embaixo (`mt-auto`), de modo que os
 *  botões de três cards vizinhos se alinham mesmo com títulos de
 *  tamanhos diferentes.
 *
 *  ACESSIBILIDADE — a capa é um link só para o mouse
 *  ─────────────────────────────────────────────────
 *  A imagem leva à página do prompt no clique, mas sai da ordem de
 *  tabulação e do leitor de tela (`aria-hidden` + `tabIndex=-1`).
 *  O mesmo destino já está em "Ver prompt", com nome acessível
 *  próprio: mantê-la anunciada criaria dois links idênticos por
 *  card, e o teclado passaria duas vezes pelo mesmo lugar.
 *
 *  Nada de números inventados: não há contador de acessos, nota,
 *  curtida ou download. O que o card mostra é o que foi cadastrado.
 * ══════════════════════════════════════════════════════════════════
 */
export function CardPrompt({
  prompt,
  indice = 0,
}: {
  prompt: PromptLab;
  /** Posição na grade — só escalona a entrada. */
  indice?: number;
}) {
  const destino = caminhoPrompt(prompt.codigo);

  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        ease: EASE,
        /* O escalonamento para na sexta peça: numa grade longa, o
           atraso somado faria o último card aparecer segundos depois
           do primeiro. */
        delay: Math.min(indice, 5) * 0.06,
      }}
      className="group/card flex flex-col overflow-hidden rounded-card
                 border border-white/10 bg-void
                 transition-[transform,border-color,box-shadow] duration-500
                 ease-[cubic-bezier(0.16,1,0.3,1)]
                 hover:-translate-y-1 hover:border-electric/40
                 hover:shadow-[0_24px_50px_-28px_rgba(11,15,20,0.45)]"
    >
      <Link
        to={destino}
        aria-hidden="true"
        tabIndex={-1}
        className="block aspect-[16/10] w-full overflow-hidden"
      >
        <Capa
          src={prompt.capa}
          codigo={prompt.codigo}
          titulo={prompt.titulo}
          className="size-full"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {/* ── Código · categoria · ferramenta ─────────────────────── */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[0.6875rem]">
          <span className="font-mono font-semibold tracking-[0.1em] text-electric-300">
            {prompt.codigo}
          </span>

          {prompt.categoria && (
            <>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span className="text-slate-500">{prompt.categoria}</span>
            </>
          )}

          {prompt.ferramenta && (
            <span
              className="ml-auto rounded-full border border-electric/30
                         bg-electric/[0.07] px-2 py-0.5 font-medium text-electric-300"
            >
              {prompt.ferramenta}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-display text-[1.0625rem] font-semibold leading-snug text-soft">
          {prompt.titulo}
        </h3>

        {prompt.descricao && (
          <p className="mt-2 text-[0.875rem] leading-relaxed text-slate-400">
            {prompt.descricao}
          </p>
        )}

        {/* ── Ações ──────────────────────────────────────────────── */}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <Link
            to={destino}
            className="group/ver inline-flex h-9 items-center gap-1.5 rounded-full
                       border border-white/12 px-3.5 text-[0.8125rem] font-medium
                       text-slate-300 transition-colors duration-300
                       hover:border-electric/50 hover:text-soft"
          >
            {labCopy.verPrompt}
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300
                         ease-[cubic-bezier(0.16,1,0.3,1)]
                         group-hover/ver:translate-x-0.5"
            />
          </Link>

          <BotaoCopiar texto={prompt.texto} tamanho="sm" />
        </div>
      </div>
    </motion.li>
  );
}
