export type ProjectCategory =
  'Websites' | 'Branding' | 'E-commerce' | 'Tecnologia NFC';

export type Project = {
  id: string;
  /** Nome do conceito — não é um cliente real. */
  name: string;
  category: ProjectCategory;
  /** Resumo do que a peça demonstra. */
  summary: string;
  /** Disciplinas aplicadas no conceito. */
  scope: string[];
  /**
   * Tipo de mockup gerado para a capa do card.
   * As capas são composições vetoriais criadas no próprio site —
   * nenhuma imagem de cliente ou projeto entregue é exibida.
   */
  mockup: 'browser' | 'phone' | 'brand' | 'card';
  /** Matiz do acento, em graus, para variar as capas dentro do azul. */
  hue: number;
};

/**
 * ⚠️  PROJETOS CONCEITUAIS
 *
 *  Todos os itens abaixo são PEÇAS DEMONSTRATIVAS criadas para
 *  apresentar a linguagem visual e o escopo de trabalho da NEW WRLD.
 *  Não representam clientes, contratos ou resultados reais, e estão
 *  rotulados como "Conceito" na interface.
 *
 *  Ao substituir por projetos reais: troque `name`, `summary` e
 *  `scope`, acrescente `image` e remova a flag de conceito no
 *  componente `ProjectCard`.
 */
export const projects: Project[] = [
  {
    id: 'aurora-institucional',
    name: 'Aurora — site institucional',
    category: 'Websites',
    summary:
      'Conceito de site institucional para empresa de serviços, com narrativa em rolagem e foco em captação de contatos.',
    scope: ['UI/UX', 'Front-end', 'SEO técnico'],
    mockup: 'browser',
    hue: 220,
  },
  {
    id: 'vertex-identidade',
    name: 'Vertex — identidade visual',
    category: 'Branding',
    summary:
      'Estudo de marca para uma consultoria de tecnologia: símbolo, malha tipográfica e sistema de aplicações.',
    scope: ['Marca', 'Sistema visual', 'Papelaria'],
    mockup: 'brand',
    hue: 212,
  },
  {
    id: 'lumen-store',
    name: 'Lumen Store — loja virtual',
    category: 'E-commerce',
    summary:
      'Conceito de loja virtual com vitrine editorial, filtros rápidos e checkout reduzido a três etapas.',
    scope: ['Vitrine', 'Checkout', 'Integrações'],
    mockup: 'phone',
    hue: 228,
  },
  {
    id: 'placa-google',
    name: 'Placa de avaliações Google',
    category: 'Tecnologia NFC',
    summary:
      'Peça inteligente de balcão: uma aproximação leva o cliente direto à tela de avaliação do perfil da empresa.',
    scope: ['Produto físico', 'NFC', 'Acabamento'],
    mockup: 'card',
    hue: 216,
  },
  {
    id: 'cartao-nfc',
    name: 'Cartão de visita NFC',
    category: 'Tecnologia NFC',
    summary:
      'Cartão em acabamento fosco que transmite contato, redes e portfólio sem aplicativo e sem digitação.',
    scope: ['Produto físico', 'NFC', 'Página de perfil'],
    mockup: 'card',
    hue: 232,
  },
  {
    id: 'nexo-landing',
    name: 'Nexo — landing page',
    category: 'Websites',
    summary:
      'Página de campanha construída em torno de uma única ação, com prova visual e formulário curto.',
    scope: ['Copywriting', 'UI', 'Conversão'],
    mockup: 'browser',
    hue: 208,
  },
  {
    id: 'forma-rebrand',
    name: 'Forma — reposicionamento',
    category: 'Branding',
    summary:
      'Exercício de reposicionamento: da marca antiga ao novo sistema, com régua de aplicação e tom de voz.',
    scope: ['Diagnóstico', 'Marca', 'Guia de uso'],
    mockup: 'brand',
    hue: 224,
  },
  {
    id: 'cardapio-digital',
    name: 'Cardápio digital por aproximação',
    category: 'Tecnologia NFC',
    summary:
      'Cardápio atualizado em tempo real, acessado pela mesa com uma aproximação — sem impressão e sem QR gasto.',
    scope: ['Produto físico', 'NFC', 'Painel de edição'],
    mockup: 'phone',
    hue: 236,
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
