import { ArrowUp, Instagram, Linkedin, MessageCircle, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn, scrollToId } from '@/lib/utils';
import { contact, navigation, site, social, whatsappLink } from '@/config/site';
import { solutions } from '@/data/solutions';

const SOCIAL_LINKS = [
  { key: 'instagram', label: 'Instagram', icon: Instagram, href: social.instagram },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: social.linkedin },
  { key: 'youtube', label: 'YouTube', icon: Youtube, href: social.youtube },
] as const;

function Heading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        'text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-slate-500',
        className,
      )}
    >
      {children}
    </h3>
  );
}

const linkClass =
  'group inline-flex items-center gap-2 text-sm text-slate-400 ' +
  'transition-colors duration-300 hover:text-white';

export function Footer() {
  const reduced = useReducedMotion();
  const wa = whatsappLink();
  const year = new Date().getFullYear();

  const socialLinks = SOCIAL_LINKS.filter((item) => item.href);

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/8 bg-absolute">
      {/* Brilho de rodapé — a chama se apagando no fim da página */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-px
                   bg-linear-to-r from-transparent via-electric/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80
                   bg-[radial-gradient(55%_100%_at_50%_0%,rgba(11,61,145,0.28),transparent_72%)]"
      />

      <Container>
        {/* ─── Bloco principal ──────────────────────────────────── */}
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Marca */}
          <div className="lg:col-span-4">
            <Logo className="h-9" />
            <p className="mt-6 font-display text-lg font-semibold text-soft">
              {site.slogan}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-500">
              {site.description}
            </p>

            {socialLinks.length > 0 ? (
              <ul className="mt-8 flex gap-2.5">
                {socialLinks.map((item) => (
                  <li key={item.key}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${site.name} no ${item.label}`}
                      className="grid size-10 place-items-center rounded-full
                                 border border-white/10 bg-white/[0.03] text-slate-400
                                 transition-[color,border-color,background-color,box-shadow,transform]
                                 duration-400 hover:-translate-y-0.5
                                 hover:border-electric/50 hover:bg-electric/12
                                 hover:text-electric-100
                                 hover:shadow-[0_0_24px_-6px_rgba(37,99,235,0.85)]"
                    >
                      <item.icon
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={1.6}
                      />
                    </a>
                  </li>
                ))}
                {wa && (
                  <li>
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Falar com a ${site.name} no WhatsApp`}
                      className="grid size-10 place-items-center rounded-full
                                 border border-white/10 bg-white/[0.03] text-slate-400
                                 transition-[color,border-color,background-color,box-shadow,transform]
                                 duration-400 hover:-translate-y-0.5
                                 hover:border-emerald-400/50 hover:bg-emerald-400/12
                                 hover:text-emerald-200"
                    >
                      <MessageCircle
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={1.6}
                      />
                    </a>
                  </li>
                )}
              </ul>
            ) : (
              /* Sem perfis configurados, nada é exibido ao visitante —
                 melhor um espaço vazio do que um link inventado. O
                 lembrete abaixo só aparece em desenvolvimento. */
              import.meta.env.DEV && (
                <p className="mt-8 text-xs leading-relaxed text-amber-200/50">
                  [dev] Nenhuma rede social configurada. Preencha{' '}
                  <code>social</code> em <code>src/config/site.ts</code>.
                </p>
              )
            )}
          </div>

          {/* Links rápidos */}
          <nav aria-label="Links rápidos" className="lg:col-span-2">
            <Heading>Navegação</Heading>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(item.id, reduced);
                    }}
                    className={linkClass}
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-electric-300 transition-all duration-300
                                 group-hover:w-3"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Serviços */}
          <nav aria-label="Serviços" className="lg:col-span-3">
            <Heading>Serviços</Heading>
            <ul className="mt-5 space-y-3">
              {solutions.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(item.href.replace('#', ''), reduced);
                    }}
                    className={linkClass}
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-electric-300 transition-all duration-300
                                 group-hover:w-3"
                    />
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato + legal */}
          <div className="lg:col-span-3">
            <Heading>Contato</Heading>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              {wa && (
                <li>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className={linkClass}>
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.locationOnsite && (
                <li className="text-slate-500">
                  Presencial · {contact.locationOnsite}
                </li>
              )}
              {contact.locationRemote && (
                <li className="text-slate-500">
                  Remoto · {contact.locationRemote}
                </li>
              )}
              <li>
                <a
                  href="#contato"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId('contato', reduced);
                  }}
                  className={linkClass}
                >
                  Formulário de contato
                </a>
              </li>
            </ul>

            <Heading className="mt-8">Legal</Heading>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/politica-de-privacidade" className={linkClass}>
                  Política de privacidade
                </Link>
              </li>
              <li>
                <Link to="/termos-de-uso" className={linkClass}>
                  Termos de uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ─── Barra final ──────────────────────────────────────── */}
        <div className="hairline" />
        <div
          className="flex flex-col-reverse items-start justify-between gap-5
                     py-8 sm:flex-row sm:items-center"
        >
          <div className="space-y-1">
            <p className="text-xs text-slate-600">
              © {year} {site.name}. Todos os direitos reservados.
            </p>
            <p className="font-display text-xs font-medium tracking-wide text-slate-500">
              {site.slogan}
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToId('inicio', reduced)}
            className={cn(
              'group inline-flex items-center gap-2.5 rounded-full',
              'border border-white/10 bg-white/[0.03] py-2 pl-4 pr-2',
              'text-xs font-medium uppercase tracking-[0.14em] text-slate-400',
              'transition-[color,border-color,background-color] duration-400',
              'hover:border-electric/45 hover:bg-electric/10 hover:text-white',
            )}
          >
            Voltar ao topo
            <span
              aria-hidden="true"
              className="grid size-7 place-items-center rounded-full bg-white/6
                         transition-colors duration-400 group-hover:bg-electric/25"
            >
              <ArrowUp
                className="size-3.5 transition-transform duration-400
                                  group-hover:-translate-y-0.5"
              />
            </span>
          </button>
        </div>
      </Container>
    </footer>
  );
}
