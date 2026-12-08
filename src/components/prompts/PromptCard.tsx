import { CopyButton } from '@/components/prompts/CopyButton';
import type { Prompt } from '@/data/prompts';

type Props = {
  prompt: Prompt;
};

/**
 * Um prompt pronto: o nome da técnica, quando usar, o texto e o
 * botão de copiar.
 *
 * O texto é mostrado e copiado EXATAMENTE igual — nada é montado em
 * volta dele. Quem copia cola direto no ChatGPT, e o que a pessoa lê
 * na tela é o que vai na área de transferência.
 */
export function PromptCard({ prompt }: Props) {
  return (
    <li className="group relative isolate overflow-hidden rounded-card border border-white/8 bg-white/[0.022] transition-colors duration-500 hover:border-electric/35">
      <div className="p-5 sm:p-6">
        <p className="font-display text-[0.95rem] font-semibold leading-snug text-soft">
          {prompt.titulo}
        </p>
        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-slate-500">
          {prompt.quando}
        </p>

        {/* Caixa monoespaçada: é texto para copiar, não para ler
            corrido — a quebra de linha na tela é a mesma que vai
            para a área de transferência. */}
        <pre
          className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-xl
                     border border-white/6 bg-void/60 p-4 font-mono
                     text-[0.8125rem] leading-[1.65] text-slate-200"
        >
          {prompt.texto}
        </pre>

        <div className="mt-4">
          <CopyButton value={prompt.texto}>Copiar prompt</CopyButton>
        </div>
      </div>
    </li>
  );
}
