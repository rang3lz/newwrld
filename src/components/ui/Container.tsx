import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** `wide` libera a grade em telas grandes; `narrow` fecha para leitura. */
  size?: 'default' | 'wide' | 'narrow';
};

const sizes = {
  narrow: 'max-w-3xl',
  default: 'max-w-[82rem]',
  wide: 'max-w-[96rem]',
} as const;

/** Medida horizontal única do site. Nenhuma seção define a sua própria. */
export function Container({
  children,
  className,
  as: Tag = 'div',
  size = 'default',
}: Props) {
  return (
    <Tag
      className={cn('mx-auto w-full px-5 sm:px-8 lg:px-12', sizes[size], className)}
    >
      {children}
    </Tag>
  );
}
