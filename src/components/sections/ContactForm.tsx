import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  TriangleAlert,
} from 'lucide-react';
import { Button, LinkButton } from '@/components/ui/Button';
import { EASE } from '@/lib/motion';
import { cn, isValidEmail, maskPhone, onlyDigits } from '@/lib/utils';
import { serviceOptions } from '@/data/solutions';
import {
  contact,
  forms,
  isFormLive,
  mailtoLink,
  whatsappLink,
} from '@/config/site';

/* ── Modelo de dados ───────────────────────────────────────────── */

type Fields = {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  /** Campo-armadilha para robôs: humanos nunca o preenchem. */
  website: string;
};

type Errors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured';

const EMPTY: Fields = {
  name: '',
  company: '',
  phone: '',
  email: '',
  service: '',
  message: '',
  website: '',
};

/** Validação no envio e no blur — nunca a cada tecla digitada. */
function validate(values: Fields): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 3) errors.name = 'Informe seu nome completo.';

  const digits = onlyDigits(values.phone);
  if (digits.length === 0) errors.phone = 'Informe um número de WhatsApp.';
  else if (digits.length < 10) errors.phone = 'Número incompleto — inclua o DDD.';

  if (values.email.trim().length === 0)
    errors.email = 'Informe um e-mail para retorno.';
  else if (!isValidEmail(values.email))
    errors.email = 'Esse e-mail não parece válido.';

  if (!values.service) errors.service = 'Selecione um serviço de interesse.';

  if (values.message.trim().length < 15)
    errors.message = 'Conte um pouco mais — ao menos 15 caracteres.';

  return errors;
}

/* ── Campos ────────────────────────────────────────────────────── */

const fieldBase =
  'w-full rounded-xl border bg-white/[0.025] px-4 text-[0.9375rem] text-soft ' +
  'placeholder:text-slate-600 transition-[border-color,background-color,box-shadow] ' +
  'duration-300 outline-none ' +
  'hover:border-white/18 ' +
  'focus:border-electric/70 focus:bg-white/[0.045] ' +
  'focus:shadow-[0_0_0_4px_rgba(37,99,235,0.14)]';

function Field({
  label,
  error,
  hint,
  required,
  children,
  htmlFor,
  className,
}: {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  htmlFor: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[0.75rem] font-medium uppercase
                   tracking-[0.14em] text-slate-400"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-electric-400">
            *
          </span>
        )}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
          >
            <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
      {hint && !error && <p className="mt-2 text-xs text-slate-600">{hint}</p>}
    </div>
  );
}

/* ── Formulário ────────────────────────────────────────────────── */

export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const id = (field: keyof Fields) => `${uid}-${field}`;

  const set = (field: keyof Fields) => (value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Erro some assim que o usuário começa a corrigir o campo.
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const blur = (field: keyof Fields) => () => {
    const next = validate(values)[field];
    setErrors((prev) => ({ ...prev, [field]: next }));
  };

  /** Resumo do pedido, usado no fallback por WhatsApp ou e-mail. */
  const summary = () =>
    [
      `Olá! Vim pelo site da NEW WRLD.`,
      ``,
      `Nome: ${values.name}`,
      values.company ? `Empresa: ${values.company}` : null,
      `WhatsApp: ${values.phone}`,
      `E-mail: ${values.email}`,
      `Serviço de interesse: ${values.service}`,
      ``,
      `Projeto:`,
      values.message,
    ]
      .filter((line) => line !== null)
      .join('\n');

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    // Armadilha acionada → encerra em silêncio, sem avisar o robô.
    if (values.website) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = document.getElementById(
        id(Object.keys(found)[0] as keyof Fields),
      );
      first?.focus();
      first?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }

    // Sem endpoint configurado não existe envio possível. Em vez de
    // simular sucesso, o formulário declara a limitação e oferece os
    // canais diretos. Veja src/config/site.ts → forms.endpoint.
    if (!isFormLive) {
      setStatus('unconfigured');
      return;
    }

    setStatus('sending');
    try {
      const payload = {
        ...forms.extraFields,
        /* `from_name` e `replyto` são nomes reservados do Web3Forms:
           fazem o e-mail chegar com o nome de quem escreveu e com o
           Responder apontando para o visitante, em vez da caixa do
           próprio serviço. Sem o segundo, responder pelo cliente de
           e-mail não alcança ninguém. */
        from_name: values.name,
        replyto: values.email,
        nome: values.name,
        empresa: values.company,
        whatsapp: values.phone,
        email: values.email,
        servico: values.service,
        mensagem: values.message,
        origem: window.location.href,
      };

      const response = await fetch(forms.endpoint, {
        method: 'POST',
        headers:
          forms.encoding === 'json'
            ? { 'Content-Type': 'application/json', Accept: 'application/json' }
            : { Accept: 'application/json' },
        body:
          forms.encoding === 'json'
            ? JSON.stringify(payload)
            : Object.entries(payload).reduce((data, [key, value]) => {
                data.append(key, String(value));
                return data;
              }, new FormData()),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      /* O Web3Forms responde `{ success: boolean }`. Chave revogada ou
         cota estourada chega como 4xx, mas a recusa também pode vir
         com 200 e `success: false` — aí o status HTTP sozinho mentiria
         que deu certo. Serviço sem esse campo, ou sem corpo JSON, vira
         `null` e segue valendo pelo status. */
      const body: { success?: boolean } | null = await response
        .json()
        .catch(() => null);
      if (body?.success === false) throw new Error('Envio recusado.');

      setStatus('sent');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  }

  const wa = whatsappLink(summary());
  const mail = mailtoLink('Contato pelo site — NEW WRLD');

  /* ── Confirmação de envio ───────────────────────────────────── */
  if (status === 'sent') {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="flex flex-col items-start gap-5 rounded-card border
                   border-electric/35 bg-electric/[0.07] p-8 sm:p-10"
      >
        <span
          className="grid size-12 place-items-center rounded-full
                     border border-electric/50 bg-electric/15"
        >
          <CheckCircle2 aria-hidden="true" className="size-6 text-electric-200" />
        </span>
        <div>
          <h3 className="font-display text-h3 font-semibold text-soft">
            Mensagem enviada.
          </h3>
          <p className="mt-2 max-w-md text-[0.9375rem] leading-relaxed text-slate-400">
            Recebemos o seu contato e vamos responder assim que possível. Obrigado
            por começar essa conversa com a NEW WRLD.
          </p>
        </div>
        <Button variant="secondary" onClick={() => setStatus('idle')}>
          Enviar outra mensagem
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Armadilha anti-spam — fora do fluxo visual e do leitor de tela */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor={id('website')}>Não preencha este campo</label>
        <input
          id={id('website')}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set('website')(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Nome completo"
          htmlFor={id('name')}
          error={errors.name}
          required
        >
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Como podemos te chamar?"
            value={values.name}
            onChange={(e) => set('name')(e.target.value)}
            onBlur={blur('name')}
            aria-invalid={Boolean(errors.name)}
            className={cn(
              fieldBase,
              'h-12',
              errors.name ? 'border-rose-400/60' : 'border-white/10',
            )}
          />
        </Field>

        <Field label="Nome da empresa" htmlFor={id('company')} hint="Opcional">
          <input
            id={id('company')}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Sua empresa ou projeto"
            value={values.company}
            onChange={(e) => set('company')(e.target.value)}
            className={cn(fieldBase, 'h-12 border-white/10')}
          />
        </Field>

        <Field label="WhatsApp" htmlFor={id('phone')} error={errors.phone} required>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="(00) 00000-0000"
            value={values.phone}
            onChange={(e) => set('phone')(maskPhone(e.target.value))}
            onBlur={blur('phone')}
            aria-invalid={Boolean(errors.phone)}
            className={cn(
              fieldBase,
              'h-12',
              errors.phone ? 'border-rose-400/60' : 'border-white/10',
            )}
          />
        </Field>

        <Field label="E-mail" htmlFor={id('email')} error={errors.email} required>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="voce@empresa.com.br"
            value={values.email}
            onChange={(e) => set('email')(e.target.value)}
            onBlur={blur('email')}
            aria-invalid={Boolean(errors.email)}
            className={cn(
              fieldBase,
              'h-12',
              errors.email ? 'border-rose-400/60' : 'border-white/10',
            )}
          />
        </Field>
      </div>

      <Field
        label="Serviço de interesse"
        htmlFor={id('service')}
        error={errors.service}
        required
      >
        <div className="relative">
          <select
            id={id('service')}
            name="service"
            value={values.service}
            onChange={(e) => set('service')(e.target.value)}
            onBlur={blur('service')}
            aria-invalid={Boolean(errors.service)}
            className={cn(
              fieldBase,
              'h-12 appearance-none pr-11',
              errors.service ? 'border-rose-400/60' : 'border-white/10',
              values.service ? 'text-soft' : 'text-slate-600',
            )}
          >
            <option value="" disabled>
              Selecione uma opção
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 size-2
                       -translate-y-2/3 rotate-45 border-b border-r
                       border-slate-500"
          />
        </div>
      </Field>

      <Field
        label="Descrição do projeto"
        htmlFor={id('message')}
        error={errors.message}
        hint="Quanto mais contexto, mais precisa é a nossa resposta."
        required
      >
        <textarea
          id={id('message')}
          name="message"
          rows={5}
          placeholder="Conte o que você precisa, onde está hoje e aonde quer chegar."
          value={values.message}
          onChange={(e) => set('message')(e.target.value)}
          onBlur={blur('message')}
          aria-invalid={Boolean(errors.message)}
          className={cn(
            fieldBase,
            'resize-y py-3.5 leading-relaxed',
            errors.message ? 'border-rose-400/60' : 'border-white/10',
          )}
        />
      </Field>

      {/* ── Aviso de integração pendente ─────────────────────────── */}
      <AnimatePresence>
        {status === 'unconfigured' && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="rounded-xl border border-amber-300/25 bg-amber-200/[0.06] p-5"
          >
            <p className="flex gap-3 text-[0.8125rem] leading-relaxed text-amber-100/85">
              <TriangleAlert
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-amber-200"
              />
              <span>
                <strong className="font-semibold">
                  O envio automático ainda não está ativo.
                </strong>{' '}
                Este site ainda não tem um serviço de e-mail conectado, então a
                mensagem não foi transmitida.
                {wa || mail
                  ? ' Seus dados estão validados — use um dos canais abaixo para falar com a gente agora.'
                  : ' Nenhum canal de contato direto foi publicado ainda.'}
                {import.meta.env.DEV && (
                  <span className="mt-2 block text-amber-200/60">
                    [dev] Ative o envio em{' '}
                    <code className="rounded bg-black/30 px-1.5 py-0.5 text-[0.75rem]">
                      src/config/site.ts → forms.endpoint
                    </code>
                    .
                  </span>
                )}
              </span>
            </p>

            {(wa || mail) && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {wa && (
                  <LinkButton href={wa} size="sm" variant="outline">
                    Enviar por WhatsApp
                  </LinkButton>
                )}
                {mail && (
                  <LinkButton href={mail} size="sm" variant="outline">
                    Enviar por e-mail
                  </LinkButton>
                )}
              </div>
            )}

            {!wa && !mail && import.meta.env.DEV && (
              <p className="mt-3 text-xs text-amber-200/50">
                [dev] Preencha
                <code className="mx-1 rounded bg-black/30 px-1.5 py-0.5">
                  contact.whatsapp
                </code>
                ou
                <code className="mx-1 rounded bg-black/30 px-1.5 py-0.5">
                  contact.email
                </code>
                em <code>src/config/site.ts</code>.
              </p>
            )}
          </motion.div>
        )}

        {status === 'error' && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex gap-3 rounded-xl border border-rose-400/25
                       bg-rose-400/[0.07] p-4 text-[0.8125rem]
                       leading-relaxed text-rose-100/85"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              Não conseguimos enviar sua mensagem agora. Tente novamente em
              instantes
              {wa ? ' ou fale direto pelo WhatsApp.' : '.'}
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      {/* ── Envio ────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={status === 'sending'}
          className="w-full sm:w-auto"
          icon={
            status === 'sending' ? (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            ) : (
              <Send aria-hidden="true" className="size-4" />
            )
          }
        >
          {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
        </Button>

        <p className="text-xs leading-relaxed text-slate-600">
          Ao enviar, você concorda com o uso dos seus dados para retorno comercial,
          conforme a{' '}
          <a
            href="/politica-de-privacidade"
            className="text-slate-400 underline underline-offset-2 hover:text-electric-200"
          >
            política de privacidade
          </a>
          .
        </p>
      </div>

      {!isFormLive && status === 'idle' && import.meta.env.DEV && (
        <p className="flex items-center gap-2 text-xs text-amber-200/50">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-amber-300/70"
          />
          [dev] Integração de envio pendente de configuração.
        </p>
      )}

      {contact.hours && (
        <p className="text-xs text-slate-600">Atendimento: {contact.hours}.</p>
      )}
    </form>
  );
}
