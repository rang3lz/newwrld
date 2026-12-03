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
}: Props) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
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
