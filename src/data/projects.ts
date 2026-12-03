import coverIdentidade from '@/assets/images/conceito-cover-identidade-visual.webp';
import coverLanding from '@/assets/images/conceito-cover-landing-page.webp';
import coverLoja from '@/assets/images/conceito-cover-loja-virtual.webp';
import coverReposicionamento from '@/assets/images/conceito-cover-reposicionamento.webp';
import coverSite from '@/assets/images/conceito-cover-site-institucional.webp';
import coverCardapio from '@/assets/images/nfc-cover-cardapio-digital.webp';
import coverCartao from '@/assets/images/nfc-cover-cartao-visita.webp';
import coverGoogle from '@/assets/images/nfc-cover-placa-google.webp';
import coverInstagram from '@/assets/images/nfc-cover-placa-instagram.webp';
import coverSolucoes from '@/assets/images/nfc-cover-solucoes-personalizadas.webp';

export type ProjectCategory =
  'Websites' | 'Branding' | 'E-commerce' | 'Tecnologia NFC';

export type Project = {
  id: string;
  name: string;
  category: ProjectCategory;
  /** Resumo do que a peça demonstra. */
  summary: string;
  /** Disciplinas aplicadas. */
  scope: string[];
  /**
   * `true` → peça demonstrativa, sem cliente por trás. Recebe o selo
   * "Conceito" no card e o aviso no modal.
   * `false` → produto real da NEW WRLD, com arte própria.
   */
  concept: boolean;
  /**
   * Capa do card (16:11). Quando ausente, a capa é a composição
   * vetorial gerada por `ProjectMockup` a partir de `mockup`.
   */
  image?: string;
  alt?: string;
  /** Tipo de mockup gerado quando não há imagem. */
  mockup: 'browser' | 'phone' | 'brand' | 'card';
  /** Matiz do acento, em graus, para variar as capas dentro do azul. */
  hue: number;
};

/**
 * O portfólio mistura DOIS tipos de peça, e a diferença é explícita
 * na interface:
 *
 *  • Produtos NFC — reais, da própria NEW WRLD, com a arte oficial de
 *    cada peça. Sem selo, porque não há nada de hipotético neles.
 *
 *  • Conceitos de site, marca e loja — demonstrações de linguagem e
 *    escopo, com selo "Conceito". Não representam clientes, contratos
 *    nem resultados. Os nomes descrevem o tipo de trabalho em vez de
 *    inventar uma marca fictícia, que dava a impressão errada de ser
 *    um cliente real.
 *
 * A ordem alterna real e conceito para que a primeira fileira da
 * grade já mostre a amplitude dos serviços.
 */
export const projects: Project[] = [
  {
    id: 'cardapio-digital',
    name: 'Cardápio digital por aproximação',
    category: 'Tecnologia NFC',
    summary:
      'Cardápio atualizado em tempo real, acessado na mesa com uma aproximação — sem impressão, sem aplicativo e sem QR gasto.',
    scope: ['Produto físico', 'NFC', 'Painel de edição'],
    concept: false,
    image: coverCardapio,
    alt: 'Placa NFC da NEW WRLD ao lado de um celular exibindo um cardápio digital com combos, lanches e pizzas.',
    mockup: 'phone',
    hue: 236,
  },
  {
    id: 'site-institucional',
    name: 'Site institucional — empresa de serviços',
    category: 'Websites',
    summary:
      'Conceito de site institucional com narrativa em rolagem e foco em captação de contatos.',
    scope: ['UI/UX', 'Front-end', 'SEO técnico'],
    concept: true,
    image: coverSite,
    alt: 'Mockup de um site institucional aberto no navegador, com chamada principal, botões de contato e três destaques de serviço.',
    mockup: 'browser',
    hue: 220,
  },
  {
    id: 'cartao-nfc',
    name: 'Cartão de visita NFC',
    category: 'Tecnologia NFC',
    summary:
      'Cartão em acabamento fosco que transmite contato, redes e portfólio por aproximação, sem aplicativo e sem digitação.',
    scope: ['Produto físico', 'NFC', 'Página de perfil'],
    concept: false,
    image: coverCartao,
    alt: 'Cartão de visita NFC preto fosco com a marca NEW WRLD e o símbolo de aproximação, iluminado por luz azul.',
    mockup: 'card',
    hue: 232,
  },
  {
    id: 'identidade-visual',
    name: 'Identidade visual — consultoria de tecnologia',
    category: 'Branding',
    summary:
      'Estudo de marca completo: símbolo, malha tipográfica e sistema de aplicações.',
    scope: ['Marca', 'Sistema visual', 'Papelaria'],
    concept: true,
    image: coverIdentidade,
    alt: 'Painel de identidade visual: símbolo da marca, paleta de cores, amostra tipográfica, cartão impresso e aplicação em tela.',
    mockup: 'brand',
    hue: 212,
  },
  {
    id: 'placa-google',
    name: 'Placa de avaliações do Google',
    category: 'Tecnologia NFC',
    summary:
      'Peça de balcão em acrílico iluminado: uma aproximação leva o cliente direto à tela de avaliação do perfil da empresa.',
    scope: ['Produto físico', 'NFC', 'Acabamento'],
    concept: false,
    image: coverGoogle,
    alt: 'Placa NFC de acrílico iluminada em azul com o logotipo do Google e o símbolo de aproximação.',
    mockup: 'card',
    hue: 216,
  },
  {
    id: 'loja-virtual',
    name: 'Loja virtual — vitrine e checkout',
    category: 'E-commerce',
    summary:
      'Conceito de loja com vitrine editorial, filtros rápidos e checkout reduzido a três etapas.',
    scope: ['Vitrine', 'Checkout', 'Integrações'],
    concept: true,
    image: coverLoja,
    alt: 'Celular exibindo uma loja virtual com vitrine de produtos, filtros por categoria e checkout em três etapas.',
    mockup: 'phone',
    hue: 228,
  },
  {
    id: 'placa-instagram',
    name: 'Placa inteligente para Instagram',
    category: 'Tecnologia NFC',
    summary:
      'Um toque abre o perfil da empresa e sugere o seguir, sem o cliente precisar procurar pelo nome.',
    scope: ['Produto físico', 'NFC', 'Acabamento'],
    concept: false,
    image: coverInstagram,
    alt: 'Placa NFC de acrílico iluminada em azul com o ícone do Instagram e o símbolo de aproximação.',
    mockup: 'card',
    hue: 240,
  },
  {
    id: 'landing-page',
    name: 'Landing page — campanha de captação',
    category: 'Websites',
    summary:
      'Página construída em torno de uma única ação, com prova visual e formulário curto.',
    scope: ['Copywriting', 'UI', 'Conversão'],
    concept: true,
    image: coverLanding,
    alt: 'Mockup de landing page de campanha, com formulário curto de nome e e-mail e três blocos de benefício.',
    mockup: 'browser',
    hue: 208,
  },
  {
    id: 'solucoes-nfc',
    name: 'Soluções NFC personalizadas',
    category: 'Tecnologia NFC',
    summary:
      'Peças sob medida para o fluxo de atendimento específico da empresa — formato, acabamento e destino definidos caso a caso.',
    scope: ['Produto físico', 'NFC', 'Projeto sob medida'],
    concept: false,
    image: coverSolucoes,
    alt: 'Peça NFC quadrada iluminada em azul com o símbolo da chama NEW WRLD e ícones de aproximação.',
    mockup: 'card',
    hue: 224,
  },
  {
    id: 'reposicionamento',
    name: 'Reposicionamento de marca',
    category: 'Branding',
    summary:
      'Exercício de reposicionamento: da marca antiga ao novo sistema, com régua de aplicação e tom de voz.',
    scope: ['Diagnóstico', 'Marca', 'Guia de uso'],
    concept: true,
    image: coverReposicionamento,
    alt: 'Painel de sistema de marca: logotipo da NEW WRLD com a chama, paleta de três cores com os códigos hexadecimais, amostra tipográfica da Inter e variações do símbolo.',
    mockup: 'brand',
    hue: 204,
  },
];

export const projectFilters = [
  'Todos',
  'Websites',
  'Branding',
  'E-commerce',
  'Tecnologia NFC',
] as const;

export type ProjectFilter = (typeof projectFilters)[number];
