import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  id: string;
  children: ReactNode;
  className?: string;
  /** Rótulo acessível quando a seção não tem um <h2> visível próprio. */
  ariaLabel?: string;
  /** Filete luminoso no topo, marcando a transição entre seções. */
  divider?: boolean;
  /**
   * Tom do fundo. A alternância entre claro e escuro é parte do
   * desenho da página — não é um tema que o visitante escolhe.
   *
   * `light` pinta o fundo em branco suave, costura as emendas com as
   * seções escuras vizinhas e inverte as cores de texto, borda e
   * vidro de tudo que estiver dentro. Os componentes não mudam: quem
   * faz a inversão é o escopo `[data-surface]` em styles/index.css,
   * onde também está explicado por que isso funciona.
   *
   * Para manter um bloco escuro aqui dentro — uma imagem de fundo
   * escuro, uma maquete — basta marcá-lo com `data-surface="dark"`.
   */
  surface?: 'dark' | 'light';
};

/**
 * Invólucro padrão de seção: ritmo vertical, ancoragem para o menu
 * e o filete de transição que costura a página inteira.
 */
export function Section({
  id,
  children,
  className,
  ariaLabel,
  divider = true,
  surface = 'dark',
}: Props) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      /* Só a seção clara se anuncia. O escuro já é o padrão da
         página, vindo de `:root`, e marcá-lo aqui seria pior que
         inútil: o bloco `[data-surface='dark']` reescreve a paleta
         com os hex de fallback do Tailwind, trocando o oklch
         original por uma aproximação em toda seção escura. O
         atributo `dark` existe para blocos DENTRO de uma seção
         clara, onde de fato há o que desfazer. */
      data-surface={surface === 'light' ? 'light' : undefined}
      className={cn('relative scroll-mt-28 py-section', className)}
    >
      {divider && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-[82rem] px-12"
        >
          <div className="hairline" />
        </div>
      )}
      {children}
    </section>
  );
}
