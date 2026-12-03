import { Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { contact, whatsappLink } from '@/config/site';
import { ContactForm } from './ContactForm';
import ambience from '@/assets/images/hero-lampada-holografica.webp';

/**
 * Nota sobre a imagem de fundo
 * ─────────────────────────────
 * O briefing prevê uma render de sala de reuniões futurista nesta
 * seção; esse arquivo não estava no pacote de imagens. Até que ele
 * exista, usamos a cena do hero espelhada, recortada no trecho da
 * janela e muito escurecida — lê como ambiente, não como repetição.
 * Para trocar: substitua o import `ambience` pela nova imagem.
 *
 * As cenas de escritório são peças publicitárias conceituais e não
 * representam uma sede física da empresa.
 */

type Channel = {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string | null;
};

export function Contact() {
  const wa = whatsappLink();

  const channels: Channel[] = [
    contact.whatsapp && wa
      ? {
          icon: MessageCircle,
          label: 'WhatsApp',
          value: contact.phone || contact.whatsapp,
          href: wa,
        }
      : null,
    contact.email
      ? {
          icon: Mail,
          label: 'E-mail',
          value: contact.email,
          href: `mailto:${contact.email}`,
        }
      : null,
    contact.phone && !contact.whatsapp
      ? {
          icon: Phone,
          label: 'Telefone',
          value: contact.phone,
          href: `tel:${contact.phone.replace(/\D/g, '')}`,
        }
      : null,
    /* Presencial e remoto são dois itens, não uma frase só: juntos
       o texto ficava longo demais para o item e não dava para ler. */
    contact.locationOnsite
      ? {
          icon: MapPin,
          label: 'Presencial',
          value: contact.locationOnsite,
          href: null,
        }
      : null,
    contact.locationRemote
      ? {
          icon: Globe,
          label: 'Remoto',
          value: contact.locationRemote,
          href: null,
        }
      : null,
  ].filter((channel): channel is Channel => channel !== null);

  /* Esta seção não passa pelo componente <Section> — tem fundo
     ambiental próprio —, então recebe `data-surface` direto. O efeito
     é o mesmo: ver o escopo `[data-surface]` em styles/index.css. */
  return (
    <section
      id="contato"
      aria-label="Fale com a NEW WRLD"
      data-surface="light"
      className="relative isolate scroll-mt-28 overflow-hidden py-section"
    >
      {/* ── Fundo ambiental ──────────────────────────────────────── */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        {/* A imagem é a mesma de antes, e continua escura. O que muda
            é a dose: a 45% ela dominava um fundo escuro sem problema,
            mas sobre o branco suave viraria uma mancha cinza no meio
            da seção. A 14% ela lê como textura de ambiente. */}
        <img
          src={ambience}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full scale-x-[-1] object-cover object-[30%_center]
                     opacity-[0.14] blur-[2px]"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-void/82" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
                   bg-linear-to-b from-void via-void/55 to-void"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
                   bg-[radial-gradient(60%_50%_at_20%_30%,rgba(29,78,216,0.2),transparent_68%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 noise" />

      {/* ── Emenda com o rodapé ───────────────────────────────────
          As outras seções claras costuram as bordas pelo próprio
          `background-image` (ver `[data-surface]` em index.css), mas
          aqui os véus acima cobrem a seção inteira com `inset-0` e
          apagariam essa costura — a passagem para o rodapé escuro
          viraria um corte seco. Este degradê refaz a emenda ACIMA
          dos véus (-z-5 contra o -z-10 deles) e abaixo do conteúdo.
          A cor de chegada é a mesma variável que o CSS usa, então
          ele acompanha se a vizinhança mudar. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5]
                   h-section bg-linear-to-b from-transparent
                   to-[var(--seam-bottom)]"
      />

      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ─── Chamada ────────────────────────────────────────── */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow index="09">Contato</Eyebrow>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-h1 font-bold">
                <span className="text-soft">O futuro do seu negócio</span>{' '}
                <span className="text-gradient">começa agora.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-md text-lead text-slate-400">
                Toda transformação começa com uma conversa. Conte-nos sobre seu
                projeto e descubra como podemos construir novas possibilidades
                juntos.
              </p>
            </Reveal>

            {wa && (
              <Reveal delay={0.2}>
                <LinkButton href={wa} size="lg" arrow className="mt-8">
                  Vamos conversar
                </LinkButton>
              </Reveal>
            )}

            {/* ─── Canais ───────────────────────────────────────── */}
            {channels.length > 0 && (
              <Reveal delay={0.26}>
                <ul
                  className="mt-10 space-y-px overflow-hidden rounded-2xl
                               border border-white/8 bg-white/6"
                >
                  {channels.map((channel) => {
                    const Row = (
                      <>
                        <span
                          className="grid size-9 shrink-0 place-items-center rounded-xl
                                     border border-white/10 bg-white/[0.04]
                                     transition-[border-color,box-shadow] duration-400
                                     group-hover:border-electric/45
                                     group-hover:shadow-[0_0_20px_-6px_rgba(37,99,235,0.8)]"
                        >
                          <channel.icon
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-4 text-electric-300"
                          />
                        </span>
                        <span className="min-w-0">
                          <span
                            className="block text-[0.6875rem] font-medium uppercase
                                           tracking-[0.16em] text-slate-500"
                          >
                            {channel.label}
                          </span>
                          <span className="mt-1 block truncate text-[0.9375rem] text-soft">
                            {channel.value}
                          </span>
                        </span>
                      </>
                    );

                    return (
                      <li key={channel.label}>
                        {channel.href ? (
                          <a
                            href={channel.href}
                            {...(channel.href.startsWith('http')
                              ? { target: '_blank', rel: 'noopener noreferrer' }
                              : null)}
                            className="group flex items-center gap-4 bg-void/88 px-5 py-4
                                       transition-colors duration-400
                                       hover:bg-surface-2/80"
                          >
                            {Row}
                          </a>
                        ) : (
                          <div className="group flex items-center gap-4 bg-void/88 px-5 py-4">
                            {Row}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            )}
          </div>

          {/* ─── Formulário ─────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <Reveal from="right" distance={28} delay={0.1}>
              {/* `shadow-panel` em vez da sombra literal: era um preto
                  opaco, desenhado para afundar o card no escuro, e
                  sobre fundo claro viraria uma borra cinza. O
                  utilitário troca de valor junto com a superfície. */}
              <div
                className="relative overflow-hidden rounded-[1.5rem]
                           border border-white/10 bg-void/72 p-6
                           backdrop-blur-2xl sm:p-9 shadow-panel"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px
                             bg-linear-to-r from-transparent via-electric-300/70 to-transparent"
                />
                <h3 className="font-display text-h3 font-semibold text-soft">
                  Conte sobre seu projeto
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Os campos marcados com{' '}
                  <span className="text-electric-400">*</span> são obrigatórios.
                </p>

                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
