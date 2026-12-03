import { cn } from '@/lib/utils';
import flame from '@/assets/images/simbolo-lampada.webp';

type Props = {
  children: React.ReactNode;
  /** Índice editorial da seção, ex.: "02". */
  index?: string;
  className?: string;
  align?: 'left' | 'center';
};

/**
 * Rótulo de seção: índice, filete luminoso e texto em caixa alta.
 * É o elemento que dá ritmo editorial e orienta a leitura da página.
 */
export function Eyebrow({ children, index, className, align = 'left' }: Props) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 text-eyebrow font-sans font-medium uppercase',
        align === 'center' && 'justify-center',
        className,
      )}
    >
      {index ? (
        <span className="font-display font-semibold tabular-nums text-electric-400">
          {index}
        </span>
      ) : (
        <img
          src={flame}
          alt=""
          aria-hidden="true"
          className="h-3.5 w-auto opacity-90"
        />
      )}
      <span
        aria-hidden="true"
        className="h-px w-8 bg-linear-to-r from-electric/70 to-transparent"
      />
      <span className="text-slate-400">{children}</span>
    </div>
  );
}
