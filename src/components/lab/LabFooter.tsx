import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { botaoSiteOficial, labCopy } from '@/config/lab';
import { instagram } from '@/config/links';
import symbol from '@/assets/images/simbolo-lampada.webp';

/**
 * ══════════════════════════════════════════════════════════════════
 *  Rodapé do NEW WRLD LAB
 * ══════════════════════════════════════════════════════════════════
 *
 *  Fecha a página no grafite, devolvendo ao escuro da seção inicial
 *  depois do branco da biblioteca. Os links jurídicos apontam para as
 *  páginas do site institucional, que valem para as duas áreas.
 *
 *  A lâmpada aparece como marca-d'água atrás do conteúdo: assinatura,
 *  não ilustração — por isso o tamanho grande e a opacidade baixa.
 * ══════════════════════════════════════════════════════════════════
 */
export function LabFooter() {
  return (
    <footer
      data-surface="dark"
      className="relative isolate overflow-hidden border-t border-white/8 bg-graphite"
    >
      {/* Assinatura visual. */}
      <img
        src={symbol}
        alt=""
        aria-hidden="true"
        width={420}
        height={661}
        className="pointer-events-none absolute -right-6 -top-10 h-[14rem] w-auto
                   select-none opacity-[0.045] sm:right-12"
      />

      <div className="relative mx-auto w-full max-w-[82rem] px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start gap-7 lg:flex-row lg:items-center">
          {/* ── Marca ────────────────────────────────────────────── */}
          <div className="flex items-center gap-2.5">
            <Logo variant="lockup" className="h-7" decorative />
            <span aria-hidden="true" className="h-4 w-px bg-white/20" />
            <span className="font-display text-[0.8125rem] font-semibold tracking-[0.18em] text-electric-300">
              {labCopy.area}
            </span>
          </div>

          <p className="text-[0.875rem] text-slate-400 lg:ml-8">
            {labCopy.rodapeAssinatura}
          </p>

          {/* ── Links ────────────────────────────────────────────── */}
          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:ml-auto"
          >
            <a
              href={botaoSiteOficial.href}
              className="inline-flex items-center gap-1 text-[0.8125rem] text-slate-300
                         transition-colors hover:text-electric-200"
            >
              {botaoSiteOficial.label}
              <ArrowUpRight aria-hidden="true" className="size-3" />
            </a>

            {instagram.url && (
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[0.8125rem] text-slate-300
                           transition-colors hover:text-electric-200"
              >
                Instagram
                <ArrowUpRight aria-hidden="true" className="size-3" />
              </a>
            )}

            <Link
              to="/politica-de-privacidade"
              className="text-[0.8125rem] text-slate-300 transition-colors hover:text-electric-200"
            >
              Política de privacidade
            </Link>

            <Link
              to="/termos-de-uso"
              className="text-[0.8125rem] text-slate-300 transition-colors hover:text-electric-200"
            >
              Termos de uso
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/8 pt-6">
          <p className="text-[0.75rem] text-slate-500">{labCopy.rodapeDireitos}</p>
        </div>
      </div>
    </footer>
  );
}
