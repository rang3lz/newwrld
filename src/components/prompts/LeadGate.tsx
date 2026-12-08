import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { EASE } from '@/lib/motion';
import { cn, isValidEmail, maskPhone, onlyDigits } from '@/lib/utils';
import { assuntoLead, cadastroCopy, chaveCadastro } from '@/data/prompts';
import { forms, isFormLive, site } from '@/config/site';
import lockup from '@/assets/images/logo-lockup-alt.webp';

/**
 * ══════════════════════════════════════════════════════════════════
 *  O cadastro que abre o painel
 * ══════════════════════════════════════════════════════════════════
 *
 *  Quem chega pelo carrossel passa por aqui: nome, e-mail e telefone
 *  em troca do material. O cadastro vai por e-mail pelo mesmo serviço
 *  do formulário do site (Web3Forms), com assunto próprio — ver
 *  `assuntoLead` em `data/prompts.ts`.
 *
 *  ── O que este cadastro NÃO é ─────────────────────────────────────
 *  Não é segurança. Os prompts viajam no JavaScript da página, então
 *  quem abrir as ferramentas do navegador lê tudo sem preencher nada.
 *  É um pedágio de boa-fé: filtra o visitante honesto, que é a
 *  esmagadora maioria, e nada além disso.
 *
 *  ── Por que existe a saída "entrar assim mesmo" ───────────────────
 *  Se o envio falhar (rede ruim, serviço fora do ar), prender a
 *  pessoa na porta é perder o seguidor E o lead. A falha é avisada,
 *  o botão de tentar de novo fica em primeiro lugar, e a saída
 *  aparece só depois do erro.
 * ══════════════════════════════════════════════════════════════════
 */

type Campos = {
  nome: string;
  email: string;
  telefone: string;
  /** Campo-armadilha para robôs: humanos nunca o preenchem. */
  site: string;
};

type Erros = Partial<Record<keyof Campos, string>>;
type Estado = 'parado' | 'enviando' | 'erro';

const VAZIO: Campos = { nome: '', email: '', telefone: '', site: '' };

function validar(valores: Campos): Erros {
  const erros: Erros = {};

  if (valores.nome.trim().length < 3) erros.nome = 'Como você se chama?';

  if (valores.email.trim().length === 0) erros.email = 'Informe um e-mail.';
  else if (!isValidEmail(valores.email))
    erros.email = 'Esse e-mail não parece válido.';

  const digitos = onlyDigits(valores.telefone);
  if (digitos.length === 0) erros.telefone = 'Informe um WhatsApp.';
  else if (digitos.length < 10) erros.telefone = 'Número incompleto — com DDD.';

  return erros;
}

const campoBase =
  'w-full h-12 rounded-xl border bg-white/[0.025] px-4 text-[0.9375rem] text-soft ' +
  'placeholder:text-slate-600 outline-none ' +
  'transition-[border-color,background-color,box-shadow] duration-300 ' +
  'hover:border-white/18 focus:border-electric/70 focus:bg-white/[0.045] ' +
  'focus:shadow-[0_0_0_4px_rgba(37,99,235,0.14)]';

type Props = {
  /** Chamado quando o painel pode abrir. */
  onLiberar: () => void;
};

export function LeadGate({ onLiberar }: Props) {
  const uid = useId();
  const [valores, setValores] = useState<Campos>(VAZIO);
  const [erros, setErros] = useState<Erros>({});
  const [estado, setEstado] = useState<Estado>('parado');

  const id = (campo: keyof Campos) => `${uid}-${campo}`;

  const set = (campo: keyof Campos) => (valor: string) => {
    setValores((anterior) => ({ ...anterior, [campo]: valor }));
    if (erros[campo]) setErros((anterior) => ({ ...anterior, [campo]: undefined }));
  };

  const sair = (campo: keyof Campos) => () => {
    const erro = validar(valores)[campo];
    setErros((anterior) => ({ ...anterior, [campo]: erro }));
  };

  /** Guarda o cadastro no navegador e abre o painel. */
  function liberar() {
    try {
      window.localStorage.setItem(
        chaveCadastro,
        JSON.stringify({
          nome: valores.nome,
          email: valores.email,
          em: new Date().toISOString(),
        }),
      );
    } catch {
      /* Navegação privada ou armazenamento cheio: o painel abre do
         mesmo jeito, só vai pedir o cadastro de novo da próxima vez. */
    }
    onLiberar();
  }

  async function enviar(evento: React.FormEvent) {
    evento.preventDefault();

    // Armadilha acionada → encerra em silêncio, sem avisar o robô.
    if (valores.site) return;

    const encontrados = validar(valores);
    setErros(encontrados);
    if (Object.keys(encontrados).length > 0) {
      const primeiro = document.getElementById(
        id(Object.keys(encontrados)[0] as keyof Campos),
      );
      primeiro?.focus();
      return;
    }

    /* Sem serviço de envio configurado não há lead a registrar, mas
       também não há motivo para barrar a pessoa: o painel abre. */
    if (!isFormLive) {
      liberar();
      return;
    }

    setEstado('enviando');
    try {
      const payload = {
        ...forms.extraFields,
        /* Sobrescreve o assunto do formulário de contato: é o que
           separa este lead do pedido de orçamento na caixa. */
        subject: assuntoLead,
        from_name: valores.nome,
        replyto: valores.email,
        nome: valores.nome,
        email: valores.email,
        whatsapp: valores.telefone,
        origem: 'Painel de prompts (/prompts)',
      };

      const resposta = await fetch(forms.endpoint, {
        method: 'POST',
        headers:
          forms.encoding === 'json'
            ? { 'Content-Type': 'application/json', Accept: 'application/json' }
            : { Accept: 'application/json' },
        body:
          forms.encoding === 'json'
            ? JSON.stringify(payload)
            : Object.entries(payload).reduce((dados, [chave, valor]) => {
                dados.append(chave, String(valor));
                return dados;
              }, new FormData()),
      });

      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);

      /* O Web3Forms pode recusar com 200 e `success: false` — o
         status HTTP sozinho mentiria que deu certo. */
      const corpo: { success?: boolean } | null = await resposta
        .json()
        .catch(() => null);
      if (corpo?.success === false) throw new Error('Envio recusado.');

      liberar();
    } catch {
      setEstado('erro');
    }
  }

  return (
    <div className="grid min-h-dvh place-items-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="w-full max-w-[26rem]"
      >
        {/* ── Logo ─────────────────────────────────────────────── */}
        <div className="relative mx-auto w-fit">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -z-10 h-[7rem] w-[16rem] max-w-[90vw]
                       -translate-x-1/2 -translate-y-1/2 rounded-full
                       bg-[radial-gradient(closest-side,rgba(37,99,235,0.4),transparent_72%)]
                       blur-2xl"
          />
          <img
            src={lockup}
            alt={site.name}
            width={800}
            height={437}
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="h-auto w-[11rem] select-none object-contain"
          />
        </div>

        {/* ── Chamada ──────────────────────────────────────────── */}
        <div className="mt-8 text-center">
          <p className="text-eyebrow font-medium uppercase text-slate-400">
            {cadastroCopy.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-[clamp(1.6rem,6vw,2.1rem)] font-bold leading-[1.1] text-soft">
            {cadastroCopy.titulo}
          </h1>
          <p className="mx-auto mt-4 max-w-[22rem] text-[0.9375rem] leading-relaxed text-slate-400">
            {cadastroCopy.descricao}
          </p>
        </div>

        {/* ── Formulário ───────────────────────────────────────── */}
        <form onSubmit={enviar} noValidate className="mt-8 flex flex-col gap-4">
          {/* Armadilha anti-spam — fora do fluxo visual e do leitor de tela */}
          <div
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
          >
            <label htmlFor={id('site')}>Não preencha este campo</label>
            <input
              id={id('site')}
              name="site"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={valores.site}
              onChange={(e) => set('site')(e.target.value)}
            />
          </div>

          <Campo rotulo="Nome" htmlFor={id('nome')} erro={erros.nome}>
            <input
              id={id('nome')}
              name="nome"
              type="text"
              autoComplete="name"
              placeholder="Como posso te chamar?"
              value={valores.nome}
              onChange={(e) => set('nome')(e.target.value)}
              onBlur={sair('nome')}
              aria-invalid={Boolean(erros.nome)}
              className={cn(
                campoBase,
                erros.nome ? 'border-rose-400/60' : 'border-white/10',
              )}
            />
          </Campo>

          <Campo rotulo="E-mail" htmlFor={id('email')} erro={erros.email}>
            <input
              id={id('email')}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="voce@email.com"
              value={valores.email}
              onChange={(e) => set('email')(e.target.value)}
              onBlur={sair('email')}
              aria-invalid={Boolean(erros.email)}
              className={cn(
                campoBase,
                erros.email ? 'border-rose-400/60' : 'border-white/10',
              )}
            />
          </Campo>

          <Campo rotulo="WhatsApp" htmlFor={id('telefone')} erro={erros.telefone}>
            <input
              id={id('telefone')}
              name="telefone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="(00) 00000-0000"
              value={valores.telefone}
              onChange={(e) => set('telefone')(maskPhone(e.target.value))}
              onBlur={sair('telefone')}
              aria-invalid={Boolean(erros.telefone)}
              className={cn(
                campoBase,
                erros.telefone ? 'border-rose-400/60' : 'border-white/10',
              )}
            />
          </Campo>

          {estado === 'erro' && (
            <div
              role="alert"
              className="rounded-xl border border-rose-400/25 bg-rose-400/[0.07] p-4"
            >
              <p className="flex gap-2.5 text-[0.8125rem] leading-relaxed text-rose-100/85">
                <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <span>
                  Não consegui registrar seu cadastro agora. Tente de novo — ou
                  entre assim mesmo, o material é o mesmo.
                </span>
              </p>
              <button
                type="button"
                onClick={liberar}
                className="mt-3 text-[0.8125rem] text-slate-400 underline
                           underline-offset-2 transition-colors hover:text-electric-200"
              >
                Entrar assim mesmo
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={estado === 'enviando'}
            className="sheen group/btn mt-2 inline-flex h-[3.25rem] items-center
                       justify-center gap-2 rounded-full bg-electric px-7
                       font-sans text-[0.9375rem] font-medium text-white
                       transition-[transform,box-shadow,background-color] duration-300
                       ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-electric-600
                       hover:-translate-y-0.5
                       hover:shadow-[0_10px_40px_-8px_rgba(37,99,235,0.75)]
                       active:scale-[0.97] disabled:pointer-events-none
                       disabled:opacity-45"
          >
            {estado === 'enviando' ? (
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            ) : null}
            <span>
              {estado === 'enviando'
                ? 'Abrindo…'
                : estado === 'erro'
                  ? 'Tentar de novo'
                  : cadastroCopy.botao}
            </span>
            {estado === 'parado' && (
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform duration-300
                           ease-[cubic-bezier(0.16,1,0.3,1)]
                           group-hover/btn:translate-x-0.5"
              />
            )}
          </button>

          <p className="mt-1 text-center text-[0.7rem] leading-relaxed text-slate-600">
            {cadastroCopy.consentimento}{' '}
            <a
              href="/politica-de-privacidade"
              className="text-slate-400 underline underline-offset-2 hover:text-electric-200"
            >
              política de privacidade
            </a>
            .
          </p>
        </form>
      </motion.div>
    </div>
  );
}

/** Rótulo, campo e mensagem de erro. */
function Campo({
  rotulo,
  htmlFor,
  erro,
  children,
}: {
  rotulo: string;
  htmlFor: string;
  erro?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[0.72rem] font-medium uppercase
                   tracking-[0.14em] text-slate-400"
      >
        {rotulo}
      </label>
      {children}
      {erro && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-rose-300">
          <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
          {erro}
        </p>
      )}
    </div>
  );
}
