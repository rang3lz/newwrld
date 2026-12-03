import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EASE } from '@/lib/motion';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';
import { useDocumentHead } from '@/hooks/useDocumentHead';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { navigation, site } from '@/config/site';
import symbol from '@/assets/images/simbolo-lampada.webp';

/**
 * Erro 404 tratado como momento de marca: a lâmpada apagada.
 * O visitante nunca fica sem saída — menu completo logo abaixo.
 */
export default function NotFound() {
  const reduced = useReducedMotion();
  useDocumentHead({
    title: `Página não encontrada — ${site.name}`,
    description: 'A página que você procurou não existe ou foi movida.',
    noindex: true,
  });

  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-texture opacity-50
                   mask-fade-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
                   bg-[radial-gradient(45%_45%_at_50%_42%,rgba(11,61,145,0.3),transparent_72%)]"
      />

      <Container className="relative text-center">
        {/* Lâmpada apagada, que reacende ao passar o mouse */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="group mx-auto w-fit"
        >
          <img
            src={symbol}
            alt=""
            aria-hidden="true"
            className="h-24 w-auto grayscale-100 opacity-35 transition-all duration-700
                       ease-[cubic-bezier(0.16,1,0.3,1)]
                       group-hover:opacity-100 group-hover:grayscale-0
                       group-hover:[filter:drop-shadow(0_0_38px_rgba(37,99,235,0.85))]"
          />
        </motion.div>

        <motion.p
          initial={reduced ? undefined : { opacity: 0, y: 14 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="mt-10 text-eyebrow font-medium uppercase text-slate-500"
        >
          Erro 404
        </motion.p>

        <motion.h1
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
          className="mt-5 font-display text-h1 font-bold"
        >
          <span className="text-soft">Essa luz ainda</span>{' '}
          <span className="text-gradient">não foi acesa.</span>
        </motion.h1>

        <motion.p
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
          className="mx-auto mt-6 max-w-md text-lead text-slate-400"
        >
          A página que você procurou não existe, mudou de endereço ou ainda está por
          vir. Mas o caminho de volta é curto.
        </motion.p>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease: EASE }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <LinkButton href="/" size="lg" arrow>
            Voltar ao início
          </LinkButton>
          <LinkButton href="/#contato" size="lg" variant="secondary">
            Falar com a {site.name}
          </LinkButton>
        </motion.div>

        {/* Mapa rápido do site */}
        <motion.nav
          aria-label="Seções do site"
          initial={reduced ? undefined : { opacity: 0 }}
          animate={reduced ? undefined : { opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.46 }}
          className="mt-16"
        >
          <div className="hairline mx-auto max-w-sm" />
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/${item.href}`}
                  className="text-sm text-slate-500 transition-colors hover:text-electric-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>
      </Container>
    </div>
  );
}
