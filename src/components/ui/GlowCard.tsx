import type { ReactNode } from 'react';
import { useSpotlight } from '@/hooks/useSpotlight';
import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  className?: string;
  /** Camada interna — permite ajustar o padding sem perder o efeito. */
  innerClassName?: string;
  /** Intensidade do halo externo no hover. */
  glow?: 'none' | 'soft' | 'strong';
  as?: 'div' | 'article' | 'li';
};

const glows = {
  none: '',
  soft: 'hover:shadow-[0_22px_60px_-28px_rgba(37,99,235,0.45)]',
  strong: 'hover:shadow-[0_26px_80px_-26px_rgba(37,99,235,0.7)]',
} as const;

/**
 * Card de vidro com três camadas de luz:
 *   1. brilho radial que segue o cursor (`spotlight`);
 *   2. borda que acende no hover;
 *   3. halo externo projetado para baixo.
 * Tudo em opacidade/transform, para não forçar re-layout.
 */
export function GlowCard({
  children,
  className,
  innerClassName,
  glow = 'soft',
  as: Tag = 'div',
}: Props) {
  const { ref, onPointerMove } = useSpotlight<HTMLElement>();

  return (
    <Tag
      ref={ref as React.Ref<never>}
      onPointerMove={onPointerMove}
      className={cn(
        'group relative isolate overflow-hidden rounded-card',
        'border border-white/8 bg-white/[0.022]',
        'transition-[transform,border-color,box-shadow] duration-500',
        'ease-[cubic-bezier(0.16,1,0.3,1)]',
        'hover:-translate-y-1 hover:border-electric/40',
        glows[glow],
        className,
      )}
    >
      {/* 1 · brilho que acompanha o cursor */}
      <div
        aria-hidden="true"
        className="spotlight pointer-events-none absolute inset-0 -z-10 opacity-0
                   transition-opacity duration-500 group-hover:opacity-100"
      />
      {/* 2 · reflexo sutil no topo, como vidro inclinado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px
                   bg-linear-to-r from-transparent via-white/25 to-transparent
                   opacity-60 transition-opacity duration-500
                   group-hover:via-electric-300/80 group-hover:opacity-100"
      />
      <div className={cn('relative h-full', innerClassName)}>{children}</div>
    </Tag>
  );
}
