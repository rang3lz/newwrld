import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(callback: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

/**
 * `true` quando o sistema do usuário pede movimento reduzido.
 * Usado para desligar parallax, partículas e animações de entrada —
 * o CSS já neutraliza transições, mas efeitos em JS precisam disto.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => true, // SSR / primeiro paint: assume o caminho mais seguro.
  );
}
