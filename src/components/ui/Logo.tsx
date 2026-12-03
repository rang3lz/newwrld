import lockup from '@/assets/images/logo-lockup.webp';
import symbol from '@/assets/images/simbolo-lampada.webp';
import { cn } from '@/lib/utils';
import { site } from '@/config/site';

type Props = {
  /** `lockup` = símbolo + tipografia · `symbol` = só a lâmpada. */
  variant?: 'lockup' | 'symbol';
  className?: string;
  /** Define alt=""; use quando houver texto equivalente ao lado. */
  decorative?: boolean;
  priority?: boolean;
};

/**
 * Logo oficial. A arte é usada como arquivo de imagem, sem
 * reconstrução tipográfica: proporções, cores e símbolo
 * permanecem exatamente como no manual da marca.
 */
export function Logo({
  variant = 'lockup',
  className,
  decorative = false,
  priority = false,
}: Props) {
  const src = variant === 'lockup' ? lockup : symbol;
  return (
    <img
      src={src}
      alt={decorative ? '' : site.name}
      aria-hidden={decorative || undefined}
      width={variant === 'lockup' ? 800 : 420}
      height={variant === 'lockup' ? 390 : 661}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      className={cn('w-auto select-none object-contain', className)}
    />
  );
}
