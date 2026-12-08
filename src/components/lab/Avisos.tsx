import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Check, TriangleAlert } from 'lucide-react';

/**
 * ══════════════════════════════════════════════════════════════════
 *  Confirmações do LAB
 * ══════════════════════════════════════════════════════════════════
 *
 *  Um aviso curto no rodapé da tela, para confirmar que o prompt foi
 *  copiado ou que o link foi para a área de transferência.
 *
 *  Por que no rodapé e não no próprio botão: na página de um prompt
 *  o botão de copiar fica no fim de um bloco longo, e a pessoa pode
 *  tê-lo acionado pelo teclado sem estar olhando para ele. Um ponto
 *  fixo da tela é sempre encontrado.
 *
 *  POR QUE A ANIMAÇÃO É CSS, E NÃO FRAMER-MOTION
 *  ─────────────────────────────────────────────
 *  O framer-motion começa o elemento em `opacity: 0` e o traz à vida
 *  quadro a quadro. Quando o `requestAnimationFrame` é represado —
 *  aba em segundo plano, janela sem foco, aparelho economizando —, o
 *  quadro seguinte não vem e o aviso fica no DOM, com o texto certo,
 *  e invisível. Para um enfeite isso é aceitável; para a única
 *  confirmação de que a cópia funcionou, não é.
 *
 *  Aqui o estado de repouso é o VISÍVEL, e o `@keyframes aviso-entra`
 *  só diz de onde ele veio. Animação que não roda não esconde nada.
 *
 *  O aviso é anunciado por leitor de tela (`role="status"`) e some
 *  sozinho; nunca exige fechar e nunca cobre um controle.
 * ══════════════════════════════════════════════════════════════════
 */

type Tipo = 'ok' | 'erro';
type Aviso = { id: number; texto: string; tipo: Tipo };

const ContextoAviso = createContext<((texto: string, tipo?: Tipo) => void) | null>(
  null,
);

/** Quanto o aviso fica na tela. Erro dura mais: tem o que ler. */
const DURACAO = { ok: 2600, erro: 4200 } as const;

export function ProvedorAviso({ children }: { children: React.ReactNode }) {
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const temporizador = useRef<number>(0);
  const proximoId = useRef(0);

  const mostrar = useCallback((texto: string, tipo: Tipo = 'ok') => {
    window.clearTimeout(temporizador.current);
    /* O id novo força a animação a recomeçar quando a pessoa copia
       duas vezes seguidas — sem ele o aviso ficaria parado e
       pareceria que o segundo clique não funcionou. */
    proximoId.current += 1;
    setAviso({ id: proximoId.current, texto, tipo });
    temporizador.current = window.setTimeout(() => setAviso(null), DURACAO[tipo]);
  }, []);

  return (
    <ContextoAviso.Provider value={mostrar}>
      {children}

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-100 flex justify-center px-4"
      >
        {aviso && (
          <div
            /* A chave troca a cada aviso, o que remonta o elemento e
               reinicia a animação de entrada. */
            key={aviso.id}
            data-surface="dark"
            className={
              'animate-aviso flex items-center gap-2.5 rounded-full border ' +
              'px-4 py-2.5 text-[0.8125rem] font-medium shadow-lift backdrop-blur-xl ' +
              (aviso.tipo === 'ok'
                ? 'border-electric/45 bg-electric-800/90 text-white'
                : 'border-rose-400/45 bg-surface-2/95 text-rose-300')
            }
          >
            {aviso.tipo === 'ok' ? (
              <Check aria-hidden="true" className="size-4 shrink-0" />
            ) : (
              <TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
            )}
            <span>{aviso.texto}</span>
          </div>
        )}
      </div>
    </ContextoAviso.Provider>
  );
}

/**
 * Mostra uma confirmação.
 *
 * Fora do provedor devolve uma função que não faz nada, em vez de
 * estourar: o painel administrativo reaproveita botões do LAB e tem
 * avisos próprios, então ali o aviso simplesmente não aparece.
 */
export function useAviso(): (texto: string, tipo?: Tipo) => void {
  return useContext(ContextoAviso) ?? (() => {});
}
