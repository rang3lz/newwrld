import { useEffect, useState } from 'react';

/** Altura da "linha de leitura", em fração da janela, a contar do topo. */
const READING_LINE = 0.33;

/**
 * Devolve o id da seção visível no momento, para destacar o item
 * correspondente no menu.
 *
 * REGRA: vence a última seção cujo topo já passou da linha de leitura
 * — um terço da altura da janela. É a seção que o visitante está de
 * fato lendo, e a conta vale em qualquer posição da página, inclusive
 * no topo e no fim, sem caso especial.
 *
 * ⚠️  POR QUE NÃO É MAIS IntersectionObserver.
 *     A versão anterior acumulava as seções visíveis num `Map` e
 *     escolhia a de maior área. O mapa saía do ar em rolagens longas
 *     e programáticas: o observador só avisa quando um limiar é
 *     cruzado, e num salto grande a seção de destino podia nunca ser
 *     anunciada, enquanto a antiga continuava no mapa. O menu então
 *     apontava para uma seção a três telas de distância — aparecia ao
 *     ir de um card de #projetos direto para a prévia. Medir os
 *     retângulos na hora não tem estado para envelhecer.
 */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    /* A medição anda junto com o quadro desenhado: um `scroll` dispara
       dezenas de vezes por segundo, e ler `getBoundingClientRect` em
       todos eles forçaria recálculo de layout à toa. */
    let frame = 0;

    const measure = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;

      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
        else break; // Estão em ordem de documento: daqui para baixo, nenhuma passou.
      }

      setActive(current);
    };

    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids]);

  return active;
}
