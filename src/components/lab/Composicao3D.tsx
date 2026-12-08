import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EASE } from '@/lib/motion';

/**
 * ══════════════════════════════════════════════════════════════════
 *  A peça tridimensional da seção inicial do LAB
 * ══════════════════════════════════════════════════════════════════
 *
 *  Um bloco de vidro com o símbolo `</>`, atravessado por fitas
 *  metálicas azuis. É DESENHO VETORIAL, não imagem: pesa pouco mais
 *  de um parágrafo de texto, é nítido em qualquer tela e acompanha a
 *  paleta da marca sem precisar de retoque quando ela mudar.
 *
 *  A profundidade vem de três camadas — fitas atrás, bloco no meio,
 *  reflexo na frente — e de um único brilho radial. Sem neon: o
 *  material é vidro e metal escovado, não luz de letreiro.
 *
 *  Decorativa de ponta a ponta: `aria-hidden`, nenhum texto dentro
 *  dela carrega informação que não esteja escrita ao lado.
 * ══════════════════════════════════════════════════════════════════
 */
export function Composicao3D({ className }: { className?: string }) {
  const reduzido = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      /* Flutuação lenta: dá vida sem pedir atenção. Desligada para
         quem pediu movimento reduzido. */
      animate={reduzido ? undefined : { y: [0, -14, 0] }}
      transition={
        reduzido ? undefined : { duration: 9, ease: 'easeInOut', repeat: Infinity }
      }
    >
      <motion.svg
        viewBox="0 0 560 520"
        role="presentation"
        className="h-auto w-full"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
      >
        <defs>
          {/* Fita: azul profundo nas pontas, elétrico no corpo. */}
          <linearGradient id="lab-fita" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#0b3d91" stopOpacity="0.15" />
            <stop offset="35%" stopColor="#2563eb" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#7da8ff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0b3d91" stopOpacity="0.2" />
          </linearGradient>

          {/* Fita secundária, mais fria e mais apagada. */}
          <linearGradient id="lab-fita-2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0" />
            <stop offset="45%" stopColor="#4f85f5" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0b3d91" stopOpacity="0" />
          </linearGradient>

          {/* Vidro do bloco: quase transparente, com topo mais claro. */}
          <linearGradient id="lab-vidro" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#dbe7ff" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#2563eb" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#05070a" stopOpacity="0.35" />
          </linearGradient>

          {/* Borda: metal escovado pegando a luz de cima à esquerda. */}
          <linearGradient id="lab-borda" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="30%" stopColor="#7da8ff" stopOpacity="0.5" />
            <stop offset="65%" stopColor="#1d4ed8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.28" />
          </linearGradient>

          {/* Reflexo que escorre pela face do bloco. */}
          <linearGradient id="lab-reflexo" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.30" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="lab-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#1d4ed8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0b3d91" stopOpacity="0" />
          </radialGradient>

          <filter id="lab-desfoque" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>

          <filter
            id="lab-desfoque-leve"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>

        {/* ── Halo ───────────────────────────────────────────────── */}
        <ellipse cx="285" cy="262" rx="235" ry="215" fill="url(#lab-halo)" />

        {/* ── Fitas atrás do bloco ───────────────────────────────── */}
        <g filter="url(#lab-desfoque)" opacity="0.75">
          <path
            d="M 10 372 C 132 372 150 182 300 176 C 420 171 470 250 548 150"
            fill="none"
            stroke="url(#lab-fita)"
            strokeWidth="34"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M 10 372 C 132 372 150 182 300 176 C 420 171 470 250 548 150"
          fill="none"
          stroke="url(#lab-fita)"
          strokeWidth="15"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M 32 430 C 180 452 210 300 372 296 C 468 293 500 352 556 300"
          fill="none"
          stroke="url(#lab-fita-2)"
          strokeWidth="9"
          strokeLinecap="round"
          filter="url(#lab-desfoque-leve)"
        />

        {/* ── O bloco de vidro ───────────────────────────────────── */}
        <g transform="rotate(-7 285 262)">
          <rect
            x="155"
            y="132"
            width="262"
            height="262"
            rx="56"
            fill="url(#lab-vidro)"
            stroke="url(#lab-borda)"
            strokeWidth="1.6"
          />

          {/* Espessura: a face de baixo, um fio mais escura. */}
          <rect
            x="163"
            y="146"
            width="246"
            height="240"
            rx="50"
            fill="none"
            stroke="#7da8ff"
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          {/* Reflexo diagonal, cortado pelo próprio bloco. */}
          <path
            d="M 155 300 L 300 132 L 417 132 L 417 188 L 233 394 L 155 394 Z"
            fill="url(#lab-reflexo)"
            opacity="0.55"
          />

          {/* Brilho curto na quina superior esquerda. */}
          <path
            d="M 186 160 C 196 148 212 141 228 140"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* O símbolo. Desenhado, não escrito: assim não depende de
              a fonte da marca ter carregado. */}
          <g
            fill="none"
            stroke="#b4ccff"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M 243 222 L 211 263 L 243 304" />
            <path d="M 329 222 L 361 263 L 329 304" />
            {/* A barra inclina bastante: quase vertical, ela lia
                como um traço solto entre os dois sinais em vez de
                fechar o `</>`. */}
            <path d="M 314 208 L 258 318" strokeWidth="11" opacity="0.85" />
          </g>
        </g>

        {/* ── Partículas de apoio ────────────────────────────────── */}
        <circle cx="468" cy="112" r="4" fill="#7da8ff" opacity="0.7" />
        <circle cx="96" cy="196" r="3" fill="#4f85f5" opacity="0.5" />
        <circle cx="430" cy="406" r="5" fill="#2563eb" opacity="0.45" />
      </motion.svg>
    </motion.div>
  );
}
