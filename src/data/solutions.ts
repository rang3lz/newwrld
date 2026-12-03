import type { LucideIcon } from 'lucide-react';
import {
  BrainCircuit,
  Compass,
  Handshake,
  MapPin,
  MonitorSmartphone,
  Megaphone,
  Palette,
  ShoppingBag,
  Nfc,
} from 'lucide-react';

export type Solution = {
  id: string;
  title: string;
  description: string;
  /** Tópicos exibidos no verso/rodapé do card. */
  highlights: string[];
  icon: LucideIcon;
  /** Área ocupada no bento grid (12 colunas em desktop). */
  span: string;
  /** Destaque visual do card principal. */
  featured?: boolean;
  /** Âncora de destino do "Saiba mais". */
  href: string;
};

/**
 * As oito soluções da NEW WRLD, organizadas em bento grid.
 * A ordem e o `span` definem o desenho da grade — mudar um card
 * de lugar aqui recompõe a seção inteira, sem tocar no layout.
 */
export const solutions: Solution[] = [
  {
    id: 'sites',
    title: 'Desenvolvimento de sites',
    description:
      'Sites institucionais, landing pages e experiências digitais modernas, responsivas e desenvolvidas para gerar oportunidades.',
    highlights: ['Institucional', 'Landing page', 'Performance', 'SEO técnico'],
    icon: MonitorSmartphone,
    span: 'lg:col-span-7 lg:row-span-2',
    featured: true,
    href: '#contato',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    description:
      'Lojas virtuais estruturadas para proporcionar uma experiência de compra profissional e facilitar vendas.',
    highlights: ['Catálogo', 'Checkout', 'Integrações'],
    icon: ShoppingBag,
    span: 'lg:col-span-5',
    href: '#contato',
  },
  {
    id: 'branding',
    title: 'Branding e identidade visual',
    description:
      'Criação de marcas, logotipos, identidade visual, posicionamento e materiais corporativos.',
    highlights: ['Marca', 'Posicionamento', 'Materiais'],
    icon: Palette,
    span: 'lg:col-span-5',
    href: '#contato',
  },
  {
    id: 'nfc',
    title: 'Tecnologia NFC',
    description:
      'Placas inteligentes de avaliação do Google, Instagram, cartões de visita digitais, cardápios digitais e soluções por aproximação.',
    highlights: ['Placas', 'Cartões', 'Cardápios'],
    icon: Nfc,
    span: 'lg:col-span-4 lg:row-span-2',
    featured: true,
    /* Apontava para a seção #nfc, que foi removida da home. As peças
       NFC reais continuam no portfólio, que tem filtro próprio para
       elas — é o destino honesto para quem clica em "Saiba mais". */
    href: '#projetos',
  },
  {
    id: 'marketing',
    title: 'Marketing digital',
    description:
      'Estratégias de comunicação, produção de conteúdo, gestão de redes sociais e presença digital.',
    highlights: ['Conteúdo', 'Redes sociais', 'Campanhas'],
    icon: Megaphone,
    span: 'lg:col-span-4',
    href: '#contato',
  },
  {
    id: 'ia',
    title: 'Inteligência artificial e automação',
    description:
      'Implementação de soluções inteligentes, automação de processos e atendimento digital.',
    highlights: ['Automação', 'Atendimento', 'Processos'],
    icon: BrainCircuit,
    span: 'lg:col-span-4',
    href: '#contato',
  },
  {
    id: 'comercial',
    title: 'Estratégia comercial',
    description:
      'Estruturação de processos comerciais, prospecção, relacionamento com clientes e estratégias de crescimento.',
    highlights: ['Processos', 'Prospecção', 'Relacionamento'],
    icon: Handshake,
    span: 'lg:col-span-4',
    href: '#contato',
  },
  {
    id: 'presenca',
    title: 'Presença digital',
    description:
      'Otimização do Perfil da Empresa no Google e fortalecimento da visibilidade de negócios no ambiente digital.',
    highlights: ['Perfil no Google', 'Avaliações', 'Visibilidade local'],
    icon: MapPin,
    span: 'lg:col-span-4',
    href: '#contato',
  },
];

/** Opções do campo "Serviço de interesse" do formulário. */
export const serviceOptions = [
  ...solutions.map((s) => s.title),
  'Mais de um serviço',
  'Ainda não sei / quero orientação',
];

/** Ícone usado no estado vazio do seletor. */
export const fallbackIcon = Compass;
