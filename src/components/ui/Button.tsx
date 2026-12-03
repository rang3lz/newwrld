import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Mostra a seta diagonal que desliza no hover. */
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
};

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 font-sans font-medium ' +
  'rounded-full whitespace-nowrap select-none ' +
  'transition-[transform,box-shadow,background-color,border-color,color] duration-300 ' +
  'ease-[cubic-bezier(0.16,1,0.3,1)] ' +
  'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45';

const variants: Record<Variant, string> = {
  /* Azul elétrico sólido com halo. O principal pedido da ação. */
  primary:
    'sheen bg-electric text-white shadow-[0_0_0_0_rgba(37,99,235,0)] ' +
    'hover:bg-electric-600 hover:shadow-[0_10px_40px_-8px_rgba(37,99,235,0.75)] ' +
    'hover:-translate-y-0.5',

  /* Vidro: presente, mas cede a vez ao primário. */
  secondary:
    'glass text-soft hover:border-white/18 hover:bg-white/[0.07] ' +
    'hover:-translate-y-0.5 hover:shadow-[0_10px_34px_-14px_rgba(0,0,0,0.9)]',

  /* Contorno azul — usado dentro de cards sobre vidro. */
  outline:
    'border border-electric/45 text-electric-200 bg-electric/[0.06] ' +
    'hover:bg-electric/15 hover:border-electric/80 hover:text-white',

  /* Texto puro, para ações terciárias. */
  ghost: 'text-slate-300 hover:text-white hover:bg-white/5',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[0.8125rem]',
  md: 'h-11 px-5 text-[0.875rem]',
  lg: 'h-[3.25rem] px-7 text-[0.9375rem]',
};

function Inner({
  children,
  arrow,
  icon,
}: Pick<BaseProps, 'children' | 'arrow' | 'icon'>) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300
                     ease-[cubic-bezier(0.16,1,0.3,1)]
                     group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      )}
    </>
  );
}

type ButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof BaseProps>;

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  icon,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}

type LinkButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<'a'>, keyof BaseProps>;

/** Mesma aparência do Button, semântica de link. */
export function LinkButton({
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  icon,
  className,
  ...rest
}: LinkButtonProps) {
  const external = rest.href?.startsWith('http');
  return (
    <a
      className={cn(base, variants[variant], sizes[size], className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
      {...rest}
    >
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </a>
  );
}
