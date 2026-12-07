import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LinkGlyph } from '@/components/links/Glyphs';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { LinkItem } from '@/config/links';

/**
 * Botão da página de links.
 *
 * ESTRUTURA — ícone | filete | título + descrição | seta diagonal.
 * A área clicável é o cartão INTEIRO: num link de bio o dedo acerta
 * o bloco, não o texto.
 *
 * COR — o verde do WhatsApp e o degradê do Instagram ficam de fora.
 * Os três destinos usam o mesmo azul elétrico da marca; o que
 * distingue um do outro é o glifo, que continua sendo o oficial.
 *
 * SEM DESTINO — quando `href` está vazio (número ainda não
 * informado), o cartão não vira link: sai um <div> apagado, marcado
 * com `aria-disabled`, fora da ordem de tabulação e com o aviso
 * "Em breve". Nunca um link quebrado.
 */

type Props = { item: LinkItem; index: number };

/** Conteúdo visual, compartilhado pelas três formas do cartão. */
function CardBody({ item }: { item: LinkItem }) {
  const disabled = !item.href;

  return (
    <>
      {/* Brilho que acende por trás do cartão no hover/foco. */}
      {!disabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0
                     shadow-[0_0_40px_-6px_rgba(37,99,235,0.75)]
                     transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                     group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      )}

      {/* Ícone em ladrilho de vidro, com anel azul próprio. */}
      <span
        className={
          'relative grid shrink-0 place-items-center rounded-2xl ' +
          'border border-electric-500/35 bg-[linear-gradient(145deg,rgba(37,99,235,0.22),rgba(13,19,26,0.65))] ' +
          'text-electric-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ' +
          'transition-[transform,color,border-color,box-shadow] duration-400 ' +
          'ease-[cubic-bezier(0.16,1,0.3,1)] size-11 sm:size-14 ' +
          (disabled
            ? 'opacity-45'
            : 'group-hover:-translate-y-0.5 group-hover:border-electric-400/70 ' +
              'group-hover:text-electric-100 ' +
              'group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_0_26px_-6px_rgba(79,133,245,0.9)]')
        }
      >
        <LinkGlyph kind={item.kind} className="size-5.5 sm:size-7" />
      </span>

      {/* Filete separador — presente só onde há espaço para respirar. */}
      <span
        aria-hidden="true"
        className="hidden h-10 w-px shrink-0 bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.22),transparent)]
                   sm:block"
      />

      {/* Texto — quebra em vez de truncar: num aparelho de 320 px
          "Fale com Daniel Rangel" vira duas linhas, e isso é melhor
          do que entregar o nome do atendente cortado por reticências. */}
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[0.975rem] font-bold leading-tight tracking-tight text-soft sm:text-lg">
          {item.title}
        </span>
        <span className="mt-1 block text-sm leading-snug text-slate-400">
          {disabled ? 'Em breve' : item.description}
        </span>
        {item.meta && (
          <span className="mt-1 block text-sm font-medium leading-snug text-electric-200">
            {item.meta}
          </span>
        )}
      </span>

      {/* Seta diagonal: avança um passo na direção do movimento. */}
      <ArrowUpRight
        aria-hidden="true"
        className={
          'size-5 shrink-0 transition-[transform,color] duration-400 ' +
          'ease-[cubic-bezier(0.16,1,0.3,1)] ' +
          (disabled
            ? 'text-slate-600'
            : 'text-electric-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric-100')
        }
      />
    </>
  );
}

export function LinkCard({ item, index }: Props) {
  const reduced = useReducedMotion();
  const disabled = !item.href;

  /* `sheen` traz a varredura de luz do site institucional no hover.
     O fundo é grafite translúcido com desfoque — o vidro da marca. */
  const shell =
    'group sheen relative flex w-full items-center gap-3 rounded-[1.35rem] ' +
    'border border-white/10 bg-[linear-gradient(140deg,rgba(16,22,29,0.88),rgba(11,15,20,0.72))] ' +
    'px-4 py-4 text-left backdrop-blur-xl ' +
    'transition-[border-color,background-color,transform] duration-400 ' +
    'ease-[cubic-bezier(0.16,1,0.3,1)] sm:gap-5 sm:px-5 sm:py-5 ' +
    (disabled
      ? 'cursor-default opacity-60'
      : 'hover:border-electric-400/55 hover:bg-[linear-gradient(140deg,rgba(23,32,44,0.92),rgba(13,19,26,0.8))]');

  const content = <CardBody item={item} />;

  /* Microinteração do clique: o cartão afunda levemente e volta.
     Fica no <li> em vez de no link para não disputar com as
     transições de hover declaradas em CSS. */
  const press = reduced || disabled ? undefined : { scale: 0.985 };

  return (
    <motion.li
      initial={reduced ? undefined : { opacity: 0, y: 18 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: 0.55 + index * 0.09,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileTap={press}
    >
      {renderTarget(item, shell, content)}
    </motion.li>
  );
}

/** Escolhe a tag certa: externo, interno ou desativado. */
function renderTarget(item: LinkItem, className: string, content: ReactNode) {
  if (!item.href) {
    return (
      <div className={className} aria-disabled="true" role="link">
        {content}
      </div>
    );
  }

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.ariaLabel}
        className={className}
      >
        {content}
      </a>
    );
  }

  /* Destino dentro do próprio site: troca de rota, sem recarregar. */
  return (
    <Link to={item.href} aria-label={item.ariaLabel} className={className}>
      {content}
    </Link>
  );
}
