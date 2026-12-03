/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD — CONFIGURAÇÃO CENTRAL DO SITE
 * ══════════════════════════════════════════════════════════════════
 *
 *  Este é o ÚNICO arquivo que precisa ser editado para atualizar
 *  contatos, redes sociais, URL de publicação e integrações.
 *
 *  ⚠️  CAMPOS VAZIOS SÃO INTENCIONAIS.
 *      Nenhum telefone, e-mail, endereço ou perfil foi inventado.
 *      Preencha com os dados reais da empresa antes de publicar.
 *      A interface se adapta sozinha: o que não estiver preenchido
 *      é ocultado ou redirecionado para o formulário de contato.
 *
 *  Como preencher cada campo: veja o README.md, seção "Configuração".
 * ══════════════════════════════════════════════════════════════════
 */

/* Os tipos abaixo mantêm os campos como `string` mesmo quando vazios.
   Sem eles, o TypeScript trataria `''` como tipo literal e passaria a
   considerar impossível o caso em que o valor é preenchido. */

type Site = {
  name: string;
  legalName: string;
  slogan: string;
  tagline: string;
  description: string;
  shortDescription: string;
  url: string;
  locale: string;
  lang: string;
};

type Contact = {
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  phone: string;
  locationOnsite: string;
  locationRemote: string;
  hours: string;
};

type Social = {
  instagram: string;
  linkedin: string;
  behance: string;
  youtube: string;
};

type Forms = {
  endpoint: string;
  encoding: 'json' | 'formdata';
  extraFields: Record<string, string>;
};

export const site: Site = {
  /** Identidade --------------------------------------------------- */
  name: 'NEW WRLD',
  legalName: 'NEW WRLD',
  slogan: 'Bem-vindo ao novo mundo.',
  tagline: 'Acendendo novas possibilidades.',
  description:
    'A NEW WRLD conecta tecnologia, criatividade e estratégia para transformar negócios, fortalecer marcas, otimizar processos e criar novas oportunidades de crescimento.',
  shortDescription:
    'Tecnologia, estratégia e criatividade para conectar o seu negócio ao futuro.',

  /**
   * URL final de publicação (sem barra no fim).
   * Usada em canonical, Open Graph, sitemap e JSON-LD.
   *
   * Hoje aponta para o domínio do Vercel. `newwrld.vercel.app` sem o
   * hífen pertence a OUTRA conta e nunca estará disponível — por isso
   * o endereço é `new-wrld`. O antigo `newwrld-sigma.vercel.app`, que
   * o Vercel havia gerado sozinho, segue no projeto redirecionando
   * para cá com 308.
   *
   * Ao registrar um domínio próprio, troque AQUI e nos cinco lugares
   * que repetem a URL por serem estáticos: `og:url`, `og:image` e
   * `twitter:image` em index.html, o bloco JSON-LD no mesmo arquivo,
   * e `public/sitemap.xml` + a linha `Sitemap:` de `public/robots.txt`.
   */
  url: 'https://new-wrld.vercel.app',

  /** Idioma e região ---------------------------------------------- */
  locale: 'pt_BR',
  lang: 'pt-BR',
};

/**
 * ───────────────────────────────────────────────────────────────────
 *  CONTATO
 * ───────────────────────────────────────────────────────────────────
 */
export const contact: Contact = {
  /**
   * WhatsApp em formato internacional, SOMENTE DÍGITOS.
   * Ex.: '5511999999999'  (55 = Brasil, 11 = DDD)
   * Vazio → o botão flutuante leva ao formulário de contato.
   */
  whatsapp: '',

  /** Mensagem pré-preenchida ao abrir o WhatsApp. */
  whatsappMessage:
    'Olá! Vim pelo site da NEW WRLD e gostaria de conversar sobre um projeto.',

  /** E-mail comercial. Ex.: 'contato@newwrld.com.br' */
  email: '',

  /** Telefone exibido (formatação livre). Ex.: '(11) 99999-9999' */
  phone: '',

  /**
   * Localização apenas descritiva — não é um endereço de sede.
   *
   * São DOIS campos de propósito. Numa linha só, a frase inteira
   * ("Atendimento presencial em Belo Horizonte · MG e remoto para
   * todo o Brasil") estourava o item do cartão de contato e ficava
   * ilegível. Separados, cada modalidade vira um item próprio, com
   * rótulo e ícone próprios.
   *
   * Escreva valores curtos: o rótulo ("Presencial" / "Remoto") já
   * diz a modalidade, então não repita a palavra aqui. Deixe vazio
   * o que não se aplica — o item some sozinho da lista e do rodapé.
   */

  /** Praça do atendimento presencial. Ex.: 'Belo Horizonte · MG' */
  locationOnsite: 'Belo Horizonte · MG',

  /** Alcance do atendimento remoto. Ex.: 'Todo o Brasil' */
  locationRemote: 'Todo o Brasil',

  /** Horário de atendimento. Ex.: 'Segunda a sexta, 9h às 18h' */
  hours: '',
};

/**
 * ───────────────────────────────────────────────────────────────────
 *  REDES SOCIAIS — URLs completas. Vazio → o ícone não é renderizado.
 * ───────────────────────────────────────────────────────────────────
 */
export const social: Social = {
  instagram: '', // ex.: 'https://instagram.com/newwrld'
  linkedin: '', // ex.: 'https://linkedin.com/company/newwrld'
  behance: '',
  youtube: '',
};

/**
 * ───────────────────────────────────────────────────────────────────
 *  FORMULÁRIO DE CONTATO
 * ───────────────────────────────────────────────────────────────────
 *
 *  ⚠️  LIMITAÇÃO ATUAL: não há back-end nem serviço de envio
 *      integrado. Enquanto `endpoint` estiver vazio, o formulário
 *      valida os campos normalmente, mas NÃO envia nada: ele mostra
 *      um aviso explícito e oferece envio por WhatsApp ou e-mail
 *      (quando esses dados estiverem configurados acima).
 *
 *  SERVIÇO ESCOLHIDO: Web3Forms. Para ativar o envio, são dois passos:
 *
 *    1. Pegue a access_key gratuita em https://web3forms.com
 *       (basta informar o e-mail que vai receber as mensagens; a chave
 *        chega na hora, sem criar conta).
 *    2. Abaixo: troque `endpoint` por 'https://api.web3forms.com/submit'
 *       e descomente a linha `access_key` em `extraFields`.
 *
 *  Outras opções seguem documentadas no README.md, caso o serviço mude.
 */
export const forms: Forms = {
  /**
   * URL que recebe o POST do formulário. Vazio = envio desativado.
   * Web3Forms: 'https://api.web3forms.com/submit'
   */
  endpoint: '',

  /** 'json' para APIs REST e Web3Forms | 'formdata' para Formspree/Getform. */
  encoding: 'json',

  /** Campos extras enviados junto com os dados do formulário. */
  extraFields: {
    // access_key: 'COLE-AQUI-A-CHAVE-DO-WEB3FORMS',
    subject: 'Novo contato pelo site NEW WRLD',
  },
};

/**
 * ───────────────────────────────────────────────────────────────────
 *  CHAVES DE SERVIÇOS EXTERNOS (opcionais)
 * ───────────────────────────────────────────────────────────────────
 */
export const integrations: Record<string, string> = {
  googleAnalyticsId: '', // ex.: 'G-XXXXXXXXXX'
  googleSiteVerification: '',
  metaPixelId: '',
};

/**
 * ───────────────────────────────────────────────────────────────────
 *  SEÇÕES OPCIONAIS
 * ───────────────────────────────────────────────────────────────────
 */
export const features = {
  /**
   * Depoimentos. Enquanto não houver depoimentos REAIS e autorizados,
   * mantenha `false`: a seção exibe apenas a estrutura, claramente
   * rotulada como demonstração. Nunca publique avaliações fictícias.
   */
  testimonialsPublished: false,

  /** `false` remove a seção de depoimentos inteira da página. */
  showTestimonialsSection: true,

  /** Partículas (brasas) animadas no fundo. */
  particles: true,

  /** Preloader com o símbolo da lâmpada. */
  preloader: true,
} as const;

/**
 * ───────────────────────────────────────────────────────────────────
 *  NAVEGAÇÃO
 * ───────────────────────────────────────────────────────────────────
 */
export const navigation = [
  { label: 'Início', href: '#inicio', id: 'inicio' },
  { label: 'Sobre nós', href: '#sobre', id: 'sobre' },
  { label: 'Soluções', href: '#solucoes', id: 'solucoes' },
  { label: 'Projetos', href: '#projetos', id: 'projetos' },
  { label: 'Nosso método', href: '#metodo', id: 'metodo' },
  { label: 'Prévia', href: '#previa', id: 'previa' },
  { label: 'Contato', href: '#contato', id: 'contato' },
] as const;

/* ═══════════════════════════════════════════════════════════════════
   Helpers derivados — não precisam ser editados.
   ═══════════════════════════════════════════════════════════════════ */

/** Link do WhatsApp já montado, ou `null` se não houver número. */
export function whatsappLink(message = contact.whatsappMessage): string | null {
  if (!contact.whatsapp) return null;
  const digits = contact.whatsapp.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Link `mailto:` já montado, ou `null` se não houver e-mail. */
export function mailtoLink(subject = 'Contato pelo site'): string | null {
  if (!contact.email) return null;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

/** Indica se o formulário consegue de fato enviar as mensagens. */
export const isFormLive = Boolean(forms.endpoint);

/** URL absoluta a partir de um caminho relativo. */
export function absoluteUrl(path = '/'): string {
  if (!site.url) return path;
  return `${site.url.replace(/\/$/, '')}${path}`;
}
