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
   * Desde 8/12/2026 aponta para o domínio próprio, registrado na
   * Hostinger e ligado ao projeto do Vercel. O endereço do Vercel
   * (`new-wrld.vercel.app`) continua no projeto e responde, mas é
   * só reserva: nada no site deve divulgá-lo. `newwrld.vercel.app`
   * sem o hífen pertence a OUTRA conta e nunca estará disponível.
   *
   * Ao trocar de domínio de novo, mude AQUI e nos cinco lugares
   * que repetem a URL por serem estáticos: `og:url`, `og:image` e
   * `twitter:image` em index.html, o bloco JSON-LD no mesmo arquivo,
   * e `public/sitemap.xml` + a linha `Sitemap:` de `public/robots.txt`.
   */
  url: 'https://newwrld.com.br',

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
  whatsapp: '5531971186432',

  /** Mensagem pré-preenchida ao abrir o WhatsApp. */
  whatsappMessage:
    'Olá! Vim pelo site da NEW WRLD e gostaria de conversar sobre um projeto.',

  /**
   * E-mail comercial. Caixa própria na Hostinger, no domínio da marca
   * — o mesmo de `site.url`. O antigo `suporte.newwrld@gmail.com`, que
   * era Gmail, saiu do site em 09/12/2026.
   */
  email: 'contato@newwrld.com.br',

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

  /**
   * Horário de atendimento. Ex.: 'segunda a sexta, 9h às 18h'
   *
   * O texto é exibido DENTRO da frase "Atendimento: … ." abaixo do
   * formulário, então comece em minúscula e não repita "Aberto de" —
   * sairia "Atendimento: Aberto de segunda a sexta".
   */
  hours:
    'segunda a sexta, 8h às 18h; fins de semana com horário marcado',
};

/**
 * ───────────────────────────────────────────────────────────────────
 *  REDES SOCIAIS — URLs completas. Vazio → o ícone não é renderizado.
 * ───────────────────────────────────────────────────────────────────
 */
export const social: Social = {
  instagram: 'https://instagram.com/newwrld.ofc',
  linkedin: '', // ex.: 'https://linkedin.com/company/newwrld' — não existe ainda
  behance: '', // sem consumidor no rodapé; ao preencher, veja Footer.tsx
  youtube: '', // não existe ainda
};

/**
 * ───────────────────────────────────────────────────────────────────
 *  FORMULÁRIO DE CONTATO
 * ───────────────────────────────────────────────────────────────────
 *
 *  ENVIO ATIVO via Web3Forms. O POST vai direto do navegador do
 *  visitante para a API deles, que encaminha a mensagem por e-mail
 *  para a caixa vinculada à `access_key`. Não há back-end próprio.
 *
 *  ⚠️  A `access_key` fica VISÍVEL no JavaScript publicado, e isso é
 *      o esperado: o Web3Forms foi feito para sites sem servidor e a
 *      chave só autoriza entregar mensagem na caixa dona dela —
 *      ninguém lê mensagens antigas nem muda o destino com ela. O que
 *      a chave exposta permite é spam direcionado; se isso começar,
 *      gere outra chave em https://web3forms.com e troque aqui.
 *
 *  Para trocar o e-mail que recebe: a caixa é definida no cadastro da
 *  chave, não aqui. Peça uma chave nova para o novo endereço.
 *
 *  Esvaziar `endpoint` desliga o envio: o formulário volta a validar
 *  os campos e mostrar o aviso de integração pendente, com os canais
 *  diretos (WhatsApp / e-mail) quando estiverem preenchidos acima.
 *
 *  Outras opções seguem documentadas no README.md, caso o serviço mude.
 */
export const forms: Forms = {
  /**
   * URL que recebe o POST do formulário. Vazio = envio desativado.
   * Web3Forms: 'https://api.web3forms.com/submit'
   */
  endpoint: 'https://api.web3forms.com/submit',

  /** 'json' para APIs REST e Web3Forms | 'formdata' para Formspree/Getform. */
  encoding: 'json',

  /**
   * Campos extras enviados junto com os dados do formulário.
   * `access_key` e `subject` são nomes reservados do Web3Forms —
   * não renomeie. Os demais campos reservados (`from_name` e
   * `replyto`) dependem do que o visitante digitou e por isso são
   * montados no ContactForm, não aqui.
   */
  extraFields: {
    access_key: 'fec75b57-6cf8-434d-9820-6f0c80feb1c5',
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
