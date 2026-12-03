import type { LayoutId, SegmentId } from '@/data/previewTemplates';

/**
 * ═══════════════════════════════════════════════════════════════════
 *  PONTE ENTRE O PORTFÓLIO E A PRÉVIA
 * ═══════════════════════════════════════════════════════════════════
 *
 *  Os cards de #projetos pedem à seção #previa que abra num formato
 *  específico ("este card é uma loja virtual → mostre a prévia de
 *  loja"). As duas seções são irmãs dentro de Home.tsx, e nenhuma é
 *  pai da outra.
 *
 *  POR QUE UM EVENTO, E NÃO ESTADO COMPARTILHADO:
 *  subir o estado da prévia até Home faria Home remontar a cada
 *  tecla digitada no nome do negócio — o estado da prévia muda
 *  muito, e Projects não tem nada a ver com isso. Um evento leva só
 *  o pedido, uma vez, e cada seção continua dona do que é dela.
 *
 *  Viajam o FORMATO e, quando a peça implica um ramo de forma óbvia,
 *  uma SUGESTÃO de segmento (ver `previewSegment` em projects.ts). A
 *  sugestão é descartada se o visitante já tiver escolhido o segmento
 *  dele: o que ele diz sobre o próprio negócio vale mais do que o
 *  palpite do card. Cor e nome nunca viajam.
 * ═══════════════════════════════════════════════════════════════════
 */

export type PreviewRequest = {
  layout: LayoutId;
  /** Sugestão, não ordem: a prévia ignora se o visitante já escolheu. */
  segment?: SegmentId;
};

const EVENT = 'newwrld:previa-formato';

/**
 * Âncora do bloco de controles + janela da prévia, dentro de #previa.
 *
 * Quem chega pelo menu ou pelo bloco "E o seu, como ficaria?" para em
 * `#previa` e lê o título. Quem chega por um card de projeto já sabe o
 * que quer ver, e parar no título esconderia justamente a recompensa:
 * numa tela de notebook os controles ficam uns 500px abaixo da dobra.
 * Por isso o card mira aqui — o visitante cai com a prévia montada no
 * formato que ele pediu, diante dos olhos.
 */
export const PREVIEW_STUDIO_ID = 'previa-estudio';

/** Pede à prévia que passe a exibir este formato. */
export function requestPreviewLayout(request: PreviewRequest): void {
  window.dispatchEvent(
    new CustomEvent<PreviewRequest>(EVENT, { detail: request }),
  );
}

/**
 * Escuta os pedidos de formato. Devolve a função de limpeza, no
 * formato que o `useEffect` espera receber de volta.
 */
export function onPreviewLayoutRequest(
  handler: (request: PreviewRequest) => void,
): () => void {
  const listener = (event: Event) => {
    handler((event as CustomEvent<PreviewRequest>).detail);
  };
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
