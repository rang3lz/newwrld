import { useCallback, useRef } from 'react';
import type { PointerEvent } from 'react';

/**
 * Faz um brilho azul acompanhar o cursor dentro do elemento.
 * Escreve `--mx` / `--my` direto no style, sem re-render do React,
 * e agenda a escrita em requestAnimationFrame para não travar a rolagem.
 *
 * Uso:
 *   const { ref, onPointerMove } = useSpotlight();
 *   <div ref={ref} onPointerMove={onPointerMove} className="group">
 *     <div className="spotlight opacity-0 group-hover:opacity-100" />
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const frame = useRef(0);

  const onPointerMove = useCallback((event: PointerEvent<HTMLElement>) => {
    // Dispositivos de toque não têm cursor para acompanhar.
    if (event.pointerType === 'touch') return;
    const node = ref.current;
    if (!node) return;

    const { clientX, clientY } = event;
    if (frame.current) return;

    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rect = node.getBoundingClientRect();
      node.style.setProperty('--mx', `${clientX - rect.left}px`);
      node.style.setProperty('--my', `${clientY - rect.top}px`);
    });
  }, []);

  return { ref, onPointerMove };
}
