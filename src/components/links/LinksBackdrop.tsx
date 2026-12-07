import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import symbol from '@/assets/images/simbolo-lampada.webp';

/**
 * Cenário da página de links.
 *
 * Tudo aqui é decorativo e vive atrás do conteúdo (`-z-10`), sem
 * capturar ponteiro. A composição imita a luz do material oficial da
 * marca, em camadas:
 *
 *   1. planeta  — arco de luz azul profunda vindo do alto;
 *   2. ondas    — fitas de energia que descem pelas laterais;
 *   3. horizonte— brilho frio no rodapé, como terreno iluminado;
 *   4. lâmpada  — símbolo da marca em marca-d'água, bem apagado;
 *   5. grade e ruído — textura que dá escala ao preto.
 *
 * DECISÕES DE PERFORMANCE
 * ───────────────────────
 * Só `opacity` e `transform` são animados: ambos rodam no compositor,
 * sem relayout nem repaint. Os desfoques são estáticos (não há
 * `filter` animado, que forçaria o navegador a refazer o blur a cada
 * frame). Com `prefers-reduced-motion`, as camadas continuam na tela
 * — a página não perde a identidade — mas paradas.
 *
 * As partículas luminosas NÃO estão aqui: são as brasas do canvas
 * `layout/Embers.tsx`, já renderizado para a aplicação inteira.
 */
export function LinksBackdrop() {
  const reduced = useReducedMotion();

  /**
   * Respiração lenta reaproveitada pelas camadas de luz.
   *
   * A faixa de opacidade é explícita porque este `animate` escreve
   * `opacity` no estilo inline do elemento e, com isso, VENCE qualquer
   * classe de opacidade do Tailwind. Quem usa `breathe` precisa dizer
   * aqui a opacidade que a camada teria em repouso — a marca-d'água
   * da lâmpada, por exemplo, respira entre 3,5% e 6%, não entre 65%
   * e 100%.
   */
  const breathe = (duration: number, from: number, to: number, delay = 0) =>
    reduced
      ? { style: { opacity: from } }
      : {
          animate: { opacity: [from, to, from] },
          transition: {
            duration,
            delay,
            repeat: Infinity,
            ease: 'easeInOut' as const,
          },
        };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* ── 1. Planeta ───────────────────────────────────────────
          Um círculo gigante ancorado acima do topo. O gradiente
          interno faz o volume; a borda de 1px desenha a atmosfera. */}
      <motion.div
        className="absolute left-1/2 top-[-78vw] size-[150vw] max-w-none -translate-x-1/2
                   rounded-full border border-electric-900/40
                   bg-[radial-gradient(circle_at_50%_72%,rgba(17,47,104,0.62),rgba(8,20,45,0.28)_46%,rgba(5,7,10,0)_70%)]
                   sm:top-[-62vw] sm:size-[120vw]
                   md:top-[-34rem] md:size-[64rem]"
        initial={reduced ? undefined : { opacity: 0, scale: 1.06 }}
        animate={reduced ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Halo quente de azul elétrico logo abaixo da borda do planeta,
          onde a logo se apoia: é ele que acende o cabeçalho. */}
      <motion.div
        className="absolute left-1/2 top-0 h-[34rem] w-[46rem] max-w-[160vw]
                   -translate-x-1/2 -translate-y-1/3 rounded-full
                   bg-[radial-gradient(closest-side,rgba(37,99,235,0.3),transparent_75%)]
                   blur-3xl"
        {...breathe(9, 0.6, 1)}
      />

      {/* ── 2. Ondas de energia ──────────────────────────────────
          Fitas verticais que acompanham as laterais. O viewBox é
          esticado (`preserveAspectRatio="none"`) porque são formas
          abstratas de luz: distorcer é parte do efeito. */}
      <motion.svg
        viewBox="0 0 400 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        initial={reduced ? undefined : { opacity: 0 }}
        animate={reduced ? undefined : { opacity: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
      >
        <defs>
          <linearGradient id="nw-ribbon-a" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
            <stop offset="35%" stopColor="#4f85f5" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#7da8ff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0b3d91" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="nw-ribbon-b" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b3d91" stopOpacity="0" />
            <stop offset="45%" stopColor="#2563eb" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#7da8ff" stopOpacity="0" />
          </linearGradient>
          <filter id="nw-ribbon-soft" x="-50%" y="-20%" width="200%" height="140%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <filter id="nw-ribbon-wide" x="-50%" y="-20%" width="200%" height="140%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        {/* Lateral esquerda — duas linhas paralelas, uma nítida e uma
            larga, que juntas leem como feixe e não como traço. */}
        <g filter="url(#nw-ribbon-wide)" opacity="0.55">
          <path
            d="M-30 940 C 70 660, 2 360, 118 -40"
            stroke="url(#nw-ribbon-a)"
            strokeWidth="26"
            fill="none"
          />
        </g>
        <path
          d="M-30 940 C 70 660, 2 360, 118 -40"
          stroke="url(#nw-ribbon-a)"
          strokeWidth="2.4"
          fill="none"
          filter="url(#nw-ribbon-soft)"
        />
        <path
          d="M-6 960 C 104 670, 36 380, 150 -30"
          stroke="url(#nw-ribbon-b)"
          strokeWidth="1.4"
          fill="none"
          filter="url(#nw-ribbon-soft)"
          opacity="0.75"
        />

        {/* Lateral direita — espelhada e deslocada, para o par não
            parecer simétrico demais. */}
        <g filter="url(#nw-ribbon-wide)" opacity="0.5">
          <path
            d="M430 920 C 330 640, 404 340, 292 -40"
            stroke="url(#nw-ribbon-a)"
            strokeWidth="24"
            fill="none"
          />
        </g>
        <path
          d="M430 920 C 330 640, 404 340, 292 -40"
          stroke="url(#nw-ribbon-a)"
          strokeWidth="2.2"
          fill="none"
          filter="url(#nw-ribbon-soft)"
        />
        <path
          d="M408 980 C 296 700, 372 400, 258 -20"
          stroke="url(#nw-ribbon-b)"
          strokeWidth="1.3"
          fill="none"
          filter="url(#nw-ribbon-soft)"
          opacity="0.7"
        />
      </motion.svg>

      {/* Deriva lenta: duas manchas de luz que atravessam o fundo e
          fazem o gradiente nunca ficar parado. */}
      <motion.div
        className="absolute -left-[18%] top-[22%] h-[30rem] w-[30rem] rounded-full
                   bg-[radial-gradient(closest-side,rgba(29,78,216,0.26),transparent_70%)]
                   blur-3xl"
        animate={reduced ? undefined : { x: [0, 46, 0], y: [0, -34, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-[20%] top-[52%] h-[32rem] w-[32rem] rounded-full
                   bg-[radial-gradient(closest-side,rgba(11,61,145,0.32),transparent_72%)]
                   blur-3xl"
        animate={reduced ? undefined : { x: [0, -52, 0], y: [0, 40, 0] }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
      />

      {/* ── 4. Lâmpada em marca-d'água ───────────────────────────
          Atrás da lista de botões, apagada ao ponto de só se notar
          quando se procura. Opacidade baixa + desfoque garantem que
          nenhum texto perca contraste por cima dela. */}
      <motion.img
        src={symbol}
        alt=""
        className="absolute left-1/2 top-[46%] h-[42rem] w-auto max-w-none
                   -translate-x-1/2 -translate-y-1/2 select-none
                   blur-[2px] sm:h-[52rem]"
        draggable={false}
        {...breathe(12, 0.035, 0.06, 0.5)}
      />

      {/* ── 3. Horizonte ─────────────────────────────────────────
          Terreno escuro com um fio de luz no alto, fechando a
          composição como no material oficial da marca. */}
      <div
        className="absolute inset-x-0 bottom-0 h-[26vh] min-h-40
                   bg-[linear-gradient(to_top,rgba(5,7,10,0.96),rgba(5,7,10,0.5)_52%,transparent)]"
      />
      <motion.div
        className="absolute inset-x-[12%] bottom-[12vh] h-px
                   bg-[linear-gradient(to_right,transparent,rgba(125,168,255,0.55),transparent)]
                   blur-[1px]"
        {...breathe(7, 0.45, 0.9, 0.8)}
      />

      {/* ── 5. Textura ───────────────────────────────────────────
          A grade dá escala ao preto; o ruído elimina o banding dos
          gradientes grandes em telas OLED. */}
      <div className="absolute inset-0 grid-texture opacity-35 mask-fade-b" />
      <div className="noise absolute inset-0" />

      {/* Vinheta: escurece as quinas e empurra o olho para o centro. */}
      <div className="absolute inset-0 bg-[radial-gradient(75%_60%_at_50%_42%,transparent,rgba(0,0,0,0.55))]" />
    </div>
  );
}
