import { useCallback } from 'react';
import { Copy, Share2 } from 'lucide-react';
import { useAviso } from '@/components/lab/Avisos';
import { labCopy } from '@/config/lab';
import { copiarTexto } from '@/lib/clipboard';
import { cn } from '@/lib/utils';

/**
 * ══════════════════════════════════════════════════════════════════
 *  Copiar e compartilhar
 * ══════════════════════════════════════════════════════════════════
 *
 *  As duas ações que o LAB existe para oferecer. Ambas confirmam no
 *  aviso do rodapé (ver `Avisos.tsx`) e nenhuma pede cadastro: o
 *  acervo é público, e cobrar um formulário para copiar um texto que
 *  já viaja no pacote da página seria encenação.
 * ══════════════════════════════════════════════════════════════════
 */

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-sans ' +
  'text-[0.8125rem] font-medium whitespace-nowrap select-none ' +
  'transition-[transform,background-color,border-color,color] duration-300 ' +
  'ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97]';

/**
 * Copia o comando EXATAMENTE como foi cadastrado.
 *
 * Nada de `trim`, de normalizar quebra de linha ou de trocar aspas:
 * em prompt, o recuo de uma linha e a quebra entre blocos fazem
 * parte da instrução.
 */
export function BotaoCopiar({
  texto,
  rotulo = labCopy.copiarPrompt,
  tamanho = 'md',
  className,
}: {
  texto: string;
  rotulo?: string;
  tamanho?: 'sm' | 'md';
  className?: string;
}) {
  const aviso = useAviso();

  const copiar = useCallback(async () => {
    const ok = await copiarTexto(texto);
    aviso(ok ? labCopy.copiado : labCopy.copiaFalhou, ok ? 'ok' : 'erro');
  }, [texto, aviso]);

  return (
    <button
      type="button"
      onClick={copiar}
      className={cn(
        base,
        'bg-electric text-white hover:bg-electric-600',
        'hover:shadow-[0_10px_30px_-10px_rgba(37,99,235,0.8)]',
        tamanho === 'sm' ? 'h-9 px-3.5' : 'h-11 px-5 text-[0.875rem]',
        className,
      )}
    >
      <Copy aria-hidden="true" className="size-3.5 shrink-0" />
      <span>{rotulo}</span>
    </button>
  );
}

/**
 * Compartilha o endereço da página do prompt.
 *
 * No celular abre a folha nativa do sistema, que é o que a pessoa
 * espera; no computador, onde `navigator.share` quase nunca existe,
 * copia o link e confirma. Um "cancelar" na folha nativa chega aqui
 * como `AbortError` e não vira aviso de erro — a pessoa desistiu,
 * não falhou.
 */
export function BotaoCompartilhar({
  url,
  titulo,
  className,
}: {
  url: string;
  titulo: string;
  className?: string;
}) {
  const aviso = useAviso();

  const compartilhar = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: titulo, url });
        return;
      } catch (erro) {
        if (erro instanceof Error && erro.name === 'AbortError') return;
        /* Qualquer outra falha: segue para a cópia do link. */
      }
    }

    const ok = await copiarTexto(url);
    aviso(ok ? labCopy.linkCopiado : labCopy.copiaFalhou, ok ? 'ok' : 'erro');
  }, [url, titulo, aviso]);

  return (
    <button
      type="button"
      onClick={compartilhar}
      className={cn(
        base,
        'h-11 border border-white/12 px-5 text-slate-300',
        'hover:border-electric/50 hover:text-white',
        className,
      )}
    >
      <Share2 aria-hidden="true" className="size-3.5 shrink-0" />
      <span>{labCopy.compartilhar}</span>
    </button>
  );
}
