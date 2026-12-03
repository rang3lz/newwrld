import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { EASE } from '@/lib/motion';
import { navigation } from '@/config/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn, scrollToId } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';

const SECTION_IDS = navigation.map((item) => item.id);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const active = useActiveSection(SECTION_IDS);
  const { scrollY } = useScroll();

  // O vidro escuro entra depois de 24px — cedo o bastante para o
  // texto nunca competir com a imagem do hero.
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  // Menu aberto: trava a rolagem do corpo e fecha no Esc.
  useEffect(() => {
    if (!open) return;
    document.body.dataset.locked = 'true';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      delete document.body.dataset.locked;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    setOpen(false);
    // Espera o menu fechar antes de rolar, senão o scroll-lock
    // ainda ativo cancela o deslocamento.
    window.setTimeout(() => scrollToId(id, reduced), open ? 240 : 0);
  };

  return (
    <>
      <header
        data-site-header
        className={cn(
          'fixed inset-x-0 top-0 z-80 transition-all duration-500',
          'ease-[cubic-bezier(0.16,1,0.3,1)]',
          scrolled
            ? 'border-b border-white/8 bg-void/72 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-18 items-center justify-between gap-6">
          {/* ── Logo ─────────────────────────────────────────────── */}
          <a
            href="#inicio"
            onClick={go('inicio')}
            aria-label="NEW WRLD — ir para o início"
            className="group relative shrink-0 rounded-md py-2"
          >
            <Logo
              priority
              className={cn(
                'h-7 transition-[height,filter] duration-500 sm:h-8',
                scrolled && 'sm:h-7',
                'group-hover:[filter:drop-shadow(0_0_14px_rgba(37,99,235,0.55))]',
              )}
            />
          </a>

          {/* ── Navegação (desktop) ──────────────────────────────── */}
          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={go(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        // px-3 em lg: com sete itens o menu passa a 15px
                        // de estourar a largura útil em 1024px. A folga
                        // maior volta em xl, onde sobra espaço.
                        'relative block rounded-full px-3 py-2 text-sm transition-colors duration-300 xl:px-3.5',
                        isActive ? 'text-white' : 'text-slate-400 hover:text-white',
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          aria-hidden="true"
                          transition={{ duration: 0.45, ease: EASE }}
                          className="absolute inset-x-3 -bottom-px h-px
                                     bg-linear-to-r from-transparent via-electric-300 to-transparent
                                     shadow-[0_0_10px_rgba(79,133,245,0.9)]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* ── Ação principal + hambúrguer ──────────────────────── */}
          <div className="flex items-center gap-2">
            {/* O invólucro controla a visibilidade: aplicar `hidden`
                direto no botão conflita com o `inline-flex` da sua
                classe base, e a ordem no CSS do Tailwind faz o
                `inline-flex` vencer — o botão não sumiria no celular. */}
            <span className="hidden sm:block">
              <LinkButton href="#contato" onClick={go('contato')} arrow size="sm">
                Inicie seu projeto
              </LinkButton>
            </span>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="group relative grid size-11 shrink-0 place-items-center
                         rounded-full border border-white/10 bg-white/[0.03]
                         transition-colors duration-300 hover:border-electric/50
                         hover:bg-electric/10 lg:hidden"
            >
              {/* Duas barras que giram e se cruzam formando o X */}
              <span className="relative block h-3 w-5">
                <motion.span
                  className="absolute left-0 block h-px w-full bg-current text-soft"
                  animate={open ? { top: 6, rotate: 45 } : { top: 1, rotate: 0 }}
                  transition={{ duration: 0.38, ease: EASE }}
                />
                <motion.span
                  className="absolute left-0 block h-px bg-current text-soft"
                  animate={
                    open
                      ? { top: 6, rotate: -45, width: '100%' }
                      : { top: 11, rotate: 0, width: '65%' }
                  }
                  transition={{ duration: 0.38, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </Container>
      </header>

      {/* ── Painel do menu (mobile) ──────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-70 bg-black/60 backdrop-blur-xs lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
            />

            <motion.div
              key="panel"
              id="menu-mobile"
              className="fixed inset-x-0 top-0 z-75 overflow-hidden
                         border-b border-white/10 bg-void/96 pt-18
                         backdrop-blur-2xl lg:hidden"
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0
                           bg-[radial-gradient(70%_60%_at_80%_0%,rgba(37,99,235,0.22),transparent_70%)]"
              />

              <nav aria-label="Navegação principal" className="relative">
                <Container className="py-6">
                  <ul>
                    {navigation.map((item, i) => (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: -18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.08 + i * 0.055,
                          duration: 0.5,
                          ease: EASE,
                        }}
                        className="border-b border-white/6 last:border-0"
                      >
                        <a
                          href={item.href}
                          onClick={go(item.id)}
                          className="group flex items-baseline gap-4 py-4"
                        >
                          <span
                            className="font-display text-xs font-semibold
                                           tabular-nums text-electric-500/70"
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={cn(
                              'font-display text-2xl font-semibold tracking-tight transition-colors',
                              active === item.id
                                ? 'text-white'
                                : 'text-slate-300 group-hover:text-white',
                            )}
                          >
                            {item.label}
                          </span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.42, duration: 0.5, ease: EASE }}
                    className="mt-7 flex flex-col gap-3 pb-2"
                  >
                    <LinkButton
                      href="#contato"
                      onClick={go('contato')}
                      arrow
                      size="lg"
                    >
                      Inicie seu projeto
                    </LinkButton>
                    <Link
                      to="/politica-de-privacidade"
                      onClick={() => setOpen(false)}
                      className="text-center text-xs text-slate-500 hover:text-slate-300"
                    >
                      Política de privacidade
                    </Link>
                  </motion.div>
                </Container>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
