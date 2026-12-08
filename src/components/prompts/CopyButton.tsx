import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = {
  /** Texto que vai para a área de transferência. */
  value: string;
  children: React.ReactNode;
  /** `ghost` é o botão secundário dentro do card. */
  tone?: 'solid' | 'ghost';
  className?: string;
};

type Estado = 'parado' | 'copiado' | 'erro';

/**
 * Copia um texto e confirma na hora.
 *
 * A confirmação fica NO PRÓPRIO botão, porque é lá que o olho está
 * quando se clica — e some sozinha depois de dois segundos. Um aviso
 * flutuante exigiria olhar para outro canto da tela.
 *
 * `navigator.clipboard` só existe em contexto seguro (https ou
 * localhost). Fora dele, e em navegador antigo, cai no campo oculto
 * com `execCommand` — que é obsoleto, mas é a única saída que
 * funciona em http e não custa nada manter.
 */
export function CopyButton({ value, children, tone = 'solid', className }: Props) {
  const [estado, setEstado] = useState<Estado>('parado');
  const timer = useRef<number>(0);

  /* Limpa o temporizador se o botão sair da tela antes de expirar:
     sem isso, o React avisaria de atualização em componente morto. */
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copiar = useCallback(async () => {
    window.clearTimeout(timer.current);

    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      } else {
        ok = copiarPorCampoOculto(value);
      }
    } catch {
      ok = copiarPorCampoOculto(value);
    }

    setEstado(ok ? 'copiado' : 'erro');
    timer.current = window.setTimeout(() => setEstado('parado'), 2000);
  }, [value]);

  const rotulo =
    estado === 'copiado' ? 'Copiado' : estado === 'erro' ? 'Não deu' : children;

  const Icone =
    estado === 'copiado' ? Check : estado === 'erro' ? TriangleAlert : Copy;

  return (
    <button
      type="button"
      onClick={copiar}
      /* O estado é anunciado por leitor de tela sem roubar o foco. */
      aria-live="polite"
      className={cn(
        'group/copy inline-flex items-center justify-center gap-2 rounded-full',
        'font-sans text-[0.8125rem] font-medium whitespace-nowrap select-none',
        'transition-[transform,background-color,border-color,color] duration-300',
        'ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97]',
        tone === 'solid'
          ? 'h-9 px-4 bg-electric text-white hover:bg-electric-600 hover:-translate-y-0.5'
          : 'h-9 px-3.5 border border-white/10 text-slate-300 hover:border-electric/50 hover:text-white',
        estado === 'copiado' &&
          'bg-electric-700 text-white border-electric/60 hover:bg-electric-700',
        estado === 'erro' && 'bg-rose-400/15 text-rose-300 border-rose-400/40',
        className,
      )}
    >
      <Icone aria-hidden="true" className="size-3.5 shrink-0" />
      <span>{rotulo}</span>
    </button>
  );
}

/** Reserva para quando a API de área de transferência não existe. */
function copiarPorCampoOculto(value: string): boolean {
  try {
    const campo = document.createElement('textarea');
    campo.value = value;
    campo.setAttribute('readonly', '');
    campo.style.position = 'fixed';
    campo.style.top = '-1000px';
    campo.style.opacity = '0';
    document.body.appendChild(campo);
    campo.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(campo);
    return ok;
  } catch {
    return false;
  }
}
