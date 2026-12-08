import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CopyButton } from '@/components/prompts/CopyButton';
import { montarPrompt, type Prompt } from '@/data/prompts';
import { cn } from '@/lib/utils';

type Props = {
  prompt: Prompt;
};

/**
 * Um prompt: nome do arquivo, o texto do assunto e os dois botões de
 * cópia.
 *
 * ── Por que DOIS botões ───────────────────────────────────────────
 *  "Copiar prompt" entrega o bloco base + o assunto: é o que se usa
 *  na PRIMEIRA imagem de uma conversa nova.
 *
 *  "Continuação" troca o bloco base por uma linha que pede a mesma
 *  linguagem visual da imagem anterior. É o formato certo da segunda
 *  imagem em diante, na MESMA conversa — repetir o bloco inteiro ali
 *  faz o gerador perder o fio e devolver outra família visual.
 *
 *  O texto exibido é só o assunto, que é a parte que muda. O bloco
 *  base aparece uma vez no topo da página, não repetido em dez
 *  cartões.
 */
export function PromptCard({ prompt }: Props) {
  const [aberto, setAberto] = useState(false);

  const pronto = prompt.status === 'pronto';

  return (
    <li className="group relative isolate overflow-hidden rounded-card border border-white/8 bg-white/[0.022] transition-colors duration-500 hover:border-electric/35">
      <div className="p-5 sm:p-6">
        {/* ── Cabeçalho: arquivo e etiquetas ──────────────────────── */}
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div className="min-w-0">
            <p className="font-display text-[0.95rem] font-semibold leading-snug text-soft">
              {prompt.resumo}
            </p>
            <p className="mt-1.5 truncate font-mono text-[0.78rem] text-electric-300">
              {prompt.arquivo}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Etiqueta>{prompt.formato}</Etiqueta>
            <Etiqueta>{prompt.uso === 'fundo' ? 'fundo' : 'herói'}</Etiqueta>
            <Etiqueta tone={pronto ? 'ok' : 'todo'}>
              {pronto ? 'na pasta' : 'a gerar'}
            </Etiqueta>
          </div>
        </div>

        {/* ── O assunto ───────────────────────────────────────────
            Em caixa monoespaçada porque é texto para copiar, não
            para ler corrido: assim a quebra de linha é a mesma que
            vai para a área de transferência. */}
        <pre
          className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-xl
                     border border-white/6 bg-void/60 p-4 font-mono
                     text-[0.8125rem] leading-[1.65] text-slate-300"
        >
          {prompt.assunto}
        </pre>

        {/* ── Ações ──────────────────────────────────────────────── */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <CopyButton value={montarPrompt(prompt)}>Copiar prompt</CopyButton>
          <CopyButton value={montarPrompt(prompt, true)} tone="ghost">
            Continuação
          </CopyButton>

          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1.5
                       text-[0.78rem] text-slate-500 transition-colors
                       hover:text-electric-200"
          >
            <span>{aberto ? 'Esconder' : 'Ver texto completo'}</span>
            <ChevronDown
              aria-hidden="true"
              className={cn(
                'size-3.5 transition-transform duration-300',
                aberto && 'rotate-180',
              )}
            />
          </button>
        </div>

        {/* ── Texto completo, exatamente como será copiado ───────── */}
        {aberto && (
          <pre
            className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-xl
                       border border-electric/25 bg-electric/[0.05] p-4 font-mono
                       text-[0.78rem] leading-[1.65] text-slate-200"
          >
            {montarPrompt(prompt)}
          </pre>
        )}
      </div>
    </li>
  );
}

/** Etiqueta curta de metadado. */
function Etiqueta({
  children,
  tone = 'neutro',
}: {
  children: React.ReactNode;
  tone?: 'neutro' | 'ok' | 'todo';
}) {
  return (
    <span
      className={cn(
        'rounded-full border px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.1em]',
        tone === 'neutro' && 'border-white/10 text-slate-400',
        tone === 'ok' && 'border-electric/40 text-electric-200',
        tone === 'todo' && 'border-amber-300/35 text-amber-300',
      )}
    >
      {children}
    </span>
  );
}
