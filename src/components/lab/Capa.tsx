import { useState } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  /** URL cadastrada no painel. Vazio aciona a capa de marca. */
  src: string;
  /** Código do prompt — é o que a capa de marca exibe. */
  codigo: string;
  /** Texto do post, usado para descrever a imagem real. */
  titulo: string;
  className?: string;
  /** `true` na página do prompt: carrega na hora e em alta prioridade. */
  prioritaria?: boolean;
};

/**
 * ══════════════════════════════════════════════════════════════════
 *  A capa de um prompt
 * ══════════════════════════════════════════════════════════════════
 *
 *  Só exibe imagem REAL, cadastrada no painel. Quando não há capa —
 *  e enquanto não houver — desenha uma placa da marca com o código
 *  do prompt, que é informação verdadeira e útil: é o mesmo código
 *  que aparece na legenda do Instagram.
 *
 *  O que NÃO se faz aqui: buscar imagem de banco de imagens, gerar
 *  miniatura falsa de resultado ou repetir a capa de outro prompt
 *  para "não ficar vazio". A placa é honesta; uma imagem emprestada
 *  seria uma promessa que o conteúdo não cumpre.
 *
 *  A placa também cobre o caso de a imagem cadastrada falhar — link
 *  quebrado, arquivo removido do Storage — em vez de deixar o ícone
 *  de imagem quebrada do navegador.
 * ══════════════════════════════════════════════════════════════════
 */
export function Capa({
  src,
  codigo,
  titulo,
  className,
  prioritaria = false,
}: Props) {
  const [falhou, setFalhou] = useState(false);
  const temImagem = Boolean(src) && !falhou;

  return (
    <div
      className={cn('relative isolate overflow-hidden bg-graphite', className)}
      data-surface="dark"
    >
      {temImagem ? (
        <img
          src={src}
          alt={`Capa do prompt ${codigo} — ${titulo}`}
          loading={prioritaria ? 'eager' : 'lazy'}
          fetchPriority={prioritaria ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFalhou(true)}
          className="size-full object-cover transition-transform duration-700
                     ease-[cubic-bezier(0.16,1,0.3,1)]
                     group-hover/card:scale-[1.04]"
        />
      ) : (
        <PlacaDeMarca codigo={codigo} />
      )}
    </div>
  );
}

/**
 * A capa desenhada: grafite, grade técnica, halo azul e o código.
 *
 * Sem a lâmpada: a arte dela é colorida e, mesmo rebaixada a 7%,
 * deixava um borrão esverdeado atrás do código que brigava com o
 * azul da marca. A assinatura da lâmpada fica onde cabe — no
 * rodapé —, e aqui a placa se resolve só com geometria.
 */
function PlacaDeMarca({ codigo }: { codigo: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative grid size-full place-items-center
                 bg-[radial-gradient(130%_110%_at_22%_0%,rgba(37,99,235,0.30),transparent_64%)]"
    >
      <div className="absolute inset-0 grid-texture opacity-50" />

      {/* Lâmina de luz diagonal — dá o acabamento de vidro das
          outras peças do LAB sem pesar nada. */}
      <div
        className="absolute inset-0
                   bg-[linear-gradient(118deg,transparent_38%,rgba(125,168,255,0.10)_50%,transparent_62%)]"
      />

      <span
        className="relative font-mono text-[1.6rem] font-semibold tracking-[0.22em]
                   text-electric-300/85
                   [text-shadow:0_0_26px_rgba(37,99,235,0.45)]"
      >
        {codigo}
      </span>
    </div>
  );
}
