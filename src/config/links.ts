/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD — CONFIGURAÇÃO DA PÁGINA DE LINKS (/links)
 * ══════════════════════════════════════════════════════════════════
 *
 *  Este é o ÚNICO arquivo que precisa ser editado para mudar o que
 *  aparece na página de links usada no Instagram da empresa:
 *  atendentes, números de WhatsApp, perfil social e a ordem dos
 *  botões.
 *
 *  ⚠️  NADA AQUI PODE SER INVENTADO.
 *      Um campo vazio não quebra a página: o botão correspondente
 *      é renderizado SEM link, marcado como "em breve" e sem foco de
 *      teclado — nunca como um link que leva a lugar nenhum.
 *
 *  A página em si não lê nada de `site.ts` além do nome da marca e
 *  da URL de publicação, de propósito: ela precisa sobreviver a
 *  mudanças no site institucional sem ajuste.
 * ══════════════════════════════════════════════════════════════════
 */

import { site } from '@/config/site';

/** Tipos de destino — definem só o ícone e o rótulo acessível. */
export type LinkKind = 'whatsapp' | 'website' | 'instagram';

export type LinkItem = {
  /** Chave estável de renderização. */
  id: string;
  kind: LinkKind;
  title: string;
  description: string;
  /**
   * Terceira linha do cartão: telefone formatado, @usuário.
   * Vazio ou ausente → a linha simplesmente não é renderizada.
   */
  meta?: string;
  /**
   * Destino. Vazio ('') desativa o botão, que deixa de ser link.
   * Caminhos internos ('/') são navegados pelo roteador, sem recarga.
   */
  href: string;
  /** `true` abre em nova aba; `false` navega dentro da própria SPA. */
  external: boolean;
  /** Rótulo lido por leitores de tela, já com o destino explícito. */
  ariaLabel: string;
};

/* ═══════════════════════════════════════════════════════════════════
   DADOS DA EMPRESA
   ═══════════════════════════════════════════════════════════════════ */

type Attendant = {
  /** Nome completo, como aparece no botão. */
  name: string;
  /** Primeiro nome — é com ele que a mensagem automática cumprimenta. */
  firstName: string;
  /**
   * WhatsApp em formato internacional, SOMENTE DÍGITOS.
   * Ex.: '5531999999999'  (55 = Brasil, 31 = DDD)
   * Vazio → o botão aparece desativado, sem link.
   */
  whatsapp: string;
  /** Mesmo número, formatado para leitura. Ex.: '(31) 99999-9999' */
  display: string;
};

/**
 * Atendimento comercial. A ORDEM desta lista é a ordem dos dois
 * primeiros botões da página.
 */
export const attendants: Attendant[] = [
  {
    name: 'Arthur Leon',
    firstName: 'Arthur',
    whatsapp: '5531987779155',
    display: '(31) 98777-9155',
  },
  {
    name: 'Daniel Rangel',
    firstName: 'Daniel',
    whatsapp: '5531971186432',
    display: '(31) 97118-6432',
  },
];

/**
 * Perfil do Instagram. `url` é o destino do botão; `handle` é o texto
 * exibido. Vazio em `url` → botão desativado.
 */
export const instagram = {
  url: 'https://www.instagram.com/newwrld.ofc/',
  handle: '@newwrld.ofc',
};

/**
 * Mensagem já digitada quando o WhatsApp abre.
 *
 * O cumprimento usa o primeiro nome do atendente para que a conversa
 * comece pessoal, e o corpo diz de onde o contato veio — é assim que
 * o time sabe que o lead chegou pelo link da bio.
 */
export function whatsappMessage(firstName: string): string {
  return `Olá, ${firstName}! Conheci a NEW WRLD e gostaria de saber mais sobre as soluções da empresa.`;
}

/** Link do WhatsApp já montado, ou '' quando não há número. */
function whatsappHref(attendant: Attendant): string {
  const digits = attendant.whatsapp.replace(/\D/g, '');
  if (!digits) return '';
  const text = encodeURIComponent(whatsappMessage(attendant.firstName));
  return `https://wa.me/${digits}?text=${text}`;
}

/* ═══════════════════════════════════════════════════════════════════
   BOTÕES — derivados dos dados acima; não há valor solto na página.
   ═══════════════════════════════════════════════════════════════════ */

export const linkItems: LinkItem[] = [
  ...attendants.map<LinkItem>((person) => {
    const href = whatsappHref(person);
    return {
      id: `whatsapp-${person.firstName.toLowerCase()}`,
      kind: 'whatsapp',
      title: `Fale com ${person.name}`,
      description: 'Atendimento comercial',
      meta: href ? person.display : undefined,
      href,
      external: true,
      ariaLabel: `Conversar com ${person.name} no WhatsApp — abre em nova aba`,
    };
  }),

  {
    id: 'site',
    kind: 'website',
    title: 'Conheça nosso site',
    description: 'Explore nossas soluções',
    /* Caminho interno: a página de links mora no mesmo deploy que o
       site (ver `site.url`), então ir para a home é uma troca de rota
       instantânea, sem recarregar nada. */
    href: '/',
    external: false,
    ariaLabel: `Ir para o site da ${site.name}`,
  },

  {
    id: 'instagram',
    kind: 'instagram',
    title: 'Siga nosso Instagram',
    description: 'Acompanhe nossas novidades',
    meta: instagram.url ? instagram.handle : undefined,
    href: instagram.url,
    external: true,
    ariaLabel: `Abrir o Instagram da ${site.name} — abre em nova aba`,
  },
];

/* ═══════════════════════════════════════════════════════════════════
   TEXTOS DA PÁGINA
   ═══════════════════════════════════════════════════════════════════ */

export const linksCopy = {
  /** Título em duas partes: a segunda recebe o gradiente da marca. */
  headlineLead: 'Bem-vindo',
  headlineAccent: 'ao novo mundo.',
  description:
    'Tecnologia, criatividade e estratégia para transformar o seu negócio.',
  eyebrow: `Escolha como deseja se conectar com a ${site.name}`,
  signature: 'Tecnologia • Estratégia • Inovação',
} as const;

/** Metadados da rota — consumidos pelo `useDocumentHead`. */
export const linksMeta = {
  path: '/links',
  title: `Links — ${site.name}`,
  description:
    'Fale com a NEW WRLD no WhatsApp, conheça o site e acompanhe nosso Instagram. Tecnologia, criatividade e estratégia para transformar o seu negócio.',
} as const;
