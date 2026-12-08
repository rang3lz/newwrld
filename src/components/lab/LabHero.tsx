import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { Composicao3D } from '@/components/lab/Composicao3D';
import { labCopy } from '@/config/lab';
import { EASE } from '@/lib/motion';

type Props = {
  busca: string;
  onBuscar: (valor: string) => void;
};

/**
 * ══════════════════════════════════════════════════════════════════
 *  Seção inicial do NEW WRLD LAB
 * ══════════════════════════════════════════════════════════════════
 *
 *  Escura, para que a biblioteca branca logo abaixo chegue como um
 *  corte de luz. O campo de busca mora aqui e não dentro da
 *  biblioteca: é a primeira coisa que alguém faz ao chegar com um
 *  código na mão, vindo da legenda de um carrossel.
 *
 *  A busca não tem botão "buscar" — filtra enquanto se digita, e o
 *  resultado está logo abaixo, na mesma tela.
 * ══════════════════════════════════════════════════════════════════
 */
export function LabHero({ busca, onBuscar }: Props) {
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden bg-void pt-[calc(var(--header-h)+2.5rem)] pb-16 sm:pb-20"
    >
      {/* ── Cenário ──────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-texture opacity-40 mask-fade-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[34rem]
                   bg-[radial-gradient(70%_60%_at_30%_0%,rgba(29,78,216,0.24),transparent_72%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[82rem] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-6">
        {/* ── Texto ──────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-[36rem]"
        >
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-electric-400" />
            <span className="text-eyebrow font-semibold uppercase text-electric-200">
              {labCopy.eyebrow}
            </span>
          </p>

          <h1 className="mt-6 font-display text-h1 font-bold text-soft">
            {labCopy.tituloLead}{' '}
            <span className="text-electric-400">{labCopy.tituloAccent}</span>
          </h1>

          <p className="mt-5 text-lead text-slate-400">{labCopy.subtitulo}</p>

          {/* ── Busca ────────────────────────────────────────────── */}
          <div className="mt-8">
            <label className="relative block">
              <span className="sr-only">{labCopy.buscaRotulo}</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-1/2 size-4.5 -translate-y-1/2 text-slate-500"
              />
              {/* `text`, não `search`: o Chrome desenha um "✕" próprio
                  no campo de busca, que apareceria ao lado do nosso. */}
              <input
                type="text"
                inputMode="search"
                autoComplete="off"
                value={busca}
                onChange={(evento) => onBuscar(evento.target.value)}
                placeholder={labCopy.buscaPlaceholder}
                className="h-14 w-full rounded-full border border-white/12 bg-white/[0.04]
                           pl-13 pr-12 text-[0.9375rem] text-soft
                           placeholder:text-slate-500 transition-colors
                           focus:border-electric/60 focus:bg-white/[0.06] focus:outline-none"
              />
              {busca && (
                <button
                  type="button"
                  onClick={() => onBuscar('')}
                  aria-label="Limpar a busca"
                  className="absolute right-3.5 top-1/2 grid size-8 -translate-y-1/2
                             place-items-center rounded-full text-slate-500
                             transition-colors hover:bg-white/8 hover:text-soft"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              )}
            </label>
          </div>
        </motion.div>

        {/* ── Peça tridimensional ────────────────────────────────── */}
        <Composicao3D className="mx-auto w-full max-w-[26rem] lg:max-w-none" />
      </div>
    </section>
  );
}
