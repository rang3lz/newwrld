import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type Ember = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
};

/**
 * Brasas digitais — partículas que sobem lentamente, como faíscas
 * da chama da marca. Deliberadamente poucas e de baixo contraste:
 * a ideia é dar profundidade ao preto, não chamar atenção.
 *
 * Decisões de performance:
 *  • canvas único de tela cheia, atrás de todo o conteúdo;
 *  • a quantidade é proporcional à largura, com teto em 46;
 *  • o loop pausa quando a aba perde o foco ou sai da viewport;
 *  • desliga por completo com `prefers-reduced-motion`.
 */
export function Embers() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let embers: Ember[] = [];
    let raf = 0;
    let running = true;
    let last = performance.now();

    const seed = () => {
      const count = Math.min(46, Math.round(width / 34));
      embers = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.5 + Math.random() * 1.5,
        speed: 6 + Math.random() * 16, // px por segundo
        drift: 8 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.18 + Math.random() * 0.42,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = (now: number) => {
      // Delta em segundos, limitado para a animação não "saltar"
      // depois de a aba ficar minimizada.
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, width, height);

      for (const e of embers) {
        e.y -= e.speed * dt;
        e.phase += dt * 0.6;
        const x = e.x + Math.sin(e.phase) * e.drift;

        if (e.y < -12) {
          e.y = height + 12;
          e.x = Math.random() * width;
        }

        // Centro claro com halo azul: lê como faísca, não como ponto.
        const glow = ctx.createRadialGradient(x, e.y, 0, x, e.y, e.r * 7);
        glow.addColorStop(0, `rgba(190, 219, 255, ${e.alpha})`);
        glow.addColorStop(0.35, `rgba(37, 99, 235, ${e.alpha * 0.5})`);
        glow.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, e.y, e.r * 7, 0, Math.PI * 2);
        ctx.fill();
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    raf = requestAnimationFrame(draw);

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-70"
    />
  );
}
