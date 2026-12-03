import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { useDocumentHead } from '@/hooks/useDocumentHead';
import { contact, site } from '@/config/site';

type Props = {
  title: string;
  updatedAt: string;
  intro: string;
  children: ReactNode;
};

/** Moldura compartilhada das páginas legais. */
export function LegalPage({ title, updatedAt, intro, children }: Props) {
  useDocumentHead({
    title: `${title} — ${site.name}`,
    description: intro,
    noindex: true,
  });

  return (
    <article className="relative pt-36 pb-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96
                   bg-[radial-gradient(60%_100%_at_50%_0%,rgba(29,78,216,0.2),transparent_70%)]"
      />

      <Container size="narrow">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-sm text-slate-400
                     transition-colors hover:text-white"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-300
                       group-hover:-translate-x-0.5"
          />
          Voltar ao site
        </Link>

        <header className="mt-10">
          <Eyebrow>Documento legal</Eyebrow>
          <h1 className="mt-5 font-display text-h1 font-bold text-soft">{title}</h1>
          <p className="mt-4 text-sm text-slate-500">
            Última atualização: {updatedAt}
          </p>
          <p className="mt-6 text-lead text-slate-400">{intro}</p>
        </header>

        <div className="hairline my-12" />

        {/* Tipografia do corpo do documento, definida uma vez só. */}
        <div
          className="space-y-10
                     [&_h2]:font-display [&_h2]:text-h3 [&_h2]:font-semibold [&_h2]:text-soft
                     [&_h3]:mt-6 [&_h3]:font-sans [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-slate-200
                     [&_p]:mt-3 [&_p]:text-[0.9375rem] [&_p]:leading-relaxed [&_p]:text-slate-400
                     [&_ul]:mt-4 [&_ul]:space-y-2.5
                     [&_li]:relative [&_li]:pl-6 [&_li]:text-[0.9375rem] [&_li]:leading-relaxed [&_li]:text-slate-400
                     [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.6em]
                     [&_li]:before:size-1.5 [&_li]:before:rounded-full
                     [&_li]:before:bg-electric/70 [&_li]:before:content-['']
                     [&_a]:text-electric-200 [&_a]:underline [&_a]:underline-offset-2
                     [&_strong]:font-semibold [&_strong]:text-slate-200"
        >
          {children}
        </div>

        <div className="hairline my-12" />

        <section className="rounded-card border border-white/8 bg-white/[0.022] p-7">
          <h2 className="font-display text-h3 font-semibold text-soft">
            Falar com a {site.name}
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate-400">
            Para exercer seus direitos, tirar dúvidas sobre este documento ou
            solicitar a exclusão dos seus dados, entre em contato pelos canais
            oficiais da empresa.
          </p>
          {contact.email ? (
            <a
              href={`mailto:${contact.email}`}
              className="mt-4 inline-block text-[0.9375rem] text-electric-200
                         underline underline-offset-2"
            >
              {contact.email}
            </a>
          ) : (
            <p className="mt-4 text-sm text-slate-600">
              Canal de contato em configuração — use o{' '}
              <Link
                to="/#contato"
                className="text-slate-400 underline underline-offset-2"
              >
                formulário do site
              </Link>
              .
            </p>
          )}
        </section>
      </Container>
    </article>
  );
}
