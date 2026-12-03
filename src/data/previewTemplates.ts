import type { LucideIcon } from 'lucide-react';
import {
  BadgeCheck,
  CalendarCheck,
  Clock,
  CreditCard,
  FileText,
  Headset,
  LayoutTemplate,
  MapPin,
  Monitor,
  Package,
  QrCode,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Store,
  Truck,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';

/**
 * ═══════════════════════════════════════════════════════════════════
 *  GERADOR DE PRÉVIA — BANCO DE TEMPLATES
 * ═══════════════════════════════════════════════════════════════════
 *
 *  Alimenta a seção "Prévia" (#previa). O visitante informa o nome do
 *  negócio, escolhe segmento, cor e formato, e a prévia é montada
 *  AQUI NO NAVEGADOR, a partir destes textos.
 *
 *  ⚠️  NÃO HÁ IA, CHAVE DE API NEM SERVIDOR ENVOLVIDOS.
 *      Tudo é composição de template: custo zero por uso, nada é
 *      enviado para fora e nada é salvo. Trocar um texto abaixo muda
 *      a prévia de todos os visitantes daquele segmento.
 *
 *  ⚠️  OS PREÇOS E ITENS SÃO EXEMPLOS DE PREENCHIMENTO.
 *      Não representam tabela de preços da NEW WRLD nem de nenhum
 *      cliente. A própria seção avisa isso ao visitante — se mudar
 *      os valores, mantenha-os genéricos e redondos, para que
 *      continuem lendo como espaço reservado.
 * ═══════════════════════════════════════════════════════════════════
 */

/* ═══════════════════════════════════════════════════════════════════
   FORMATOS
   ═══════════════════════════════════════════════════════════════════ */

export type LayoutId = 'site' | 'landing' | 'loja' | 'cardapio';

export type LayoutOption = {
  id: LayoutId;
  label: string;
  /** Frase curta exibida sob a prévia, explicando o que o formato resolve. */
  note: string;
  icon: LucideIcon;
};

export const layoutOptions: LayoutOption[] = [
  {
    id: 'site',
    label: 'Site institucional',
    note: 'Apresenta a empresa inteira: quem é, o que faz e como falar com você.',
    icon: Monitor,
  },
  {
    id: 'landing',
    label: 'Landing page',
    note: 'Uma página, um objetivo: transformar visita em contato qualificado.',
    icon: LayoutTemplate,
  },
  {
    id: 'loja',
    label: 'Loja virtual',
    note: 'Catálogo navegável com preço, carrinho e caminho curto até a compra.',
    icon: Store,
  },
  {
    id: 'cardapio',
    label: 'Cardápio digital',
    note: 'Abre pelo QR Code na mesa e manda o pedido direto para o WhatsApp.',
    icon: QrCode,
  },
];

/* ═══════════════════════════════════════════════════════════════════
   PALETAS
   Cada cor de destaque é escura o bastante para receber texto branco
   com contraste acessível (≥ 4,5:1). A prévia em si é sempre clara —
   é o que faz a janela parecer um site de verdade dentro do fundo
   escuro da NEW WRLD.
   ═══════════════════════════════════════════════════════════════════ */

export type PaletteId =
  'eletrico' | 'esmeralda' | 'vinho' | 'terracota' | 'violeta' | 'grafite';

export type Palette = {
  id: PaletteId;
  label: string;
  /** Cor dos botões, links e destaques. */
  accent: string;
  /** Tom mais fechado, para gradientes e estados de hover. */
  deep: string;
};

export const palettes: Palette[] = [
  { id: 'eletrico', label: 'Azul elétrico', accent: '#2563eb', deep: '#0b3d91' },
  { id: 'esmeralda', label: 'Verde esmeralda', accent: '#047857', deep: '#064e3b' },
  { id: 'vinho', label: 'Vinho', accent: '#9f1239', deep: '#5f0a22' },
  { id: 'terracota', label: 'Terracota', accent: '#b45309', deep: '#7c2d12' },
  { id: 'violeta', label: 'Violeta', accent: '#6d28d9', deep: '#4c1d95' },
  { id: 'grafite', label: 'Grafite', accent: '#1f2937', deep: '#0f172a' },
];

/* ═══════════════════════════════════════════════════════════════════
   SEGMENTOS
   ═══════════════════════════════════════════════════════════════════ */

export type SegmentId =
  'restaurante' | 'clinica' | 'advocacia' | 'varejo' | 'beleza' | 'servicos';

export type SegmentFeature = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export type SegmentItem = {
  name: string;
  note: string;
  /** Exemplo de preenchimento — ver o aviso no topo do arquivo. */
  price: string;
};

export type Segment = {
  id: SegmentId;
  label: string;
  /** Formato e cor que abrem selecionados ao escolher este segmento. */
  defaultLayout: LayoutId;
  defaultPalette: PaletteId;
  /** Selo pequeno acima do título do hero. */
  badge: string;
  /**
   * Título do hero. O nome entra SEMPRE no começo, seguido de
   * pontuação — assim a frase funciona com qualquer nome, sem
   * depender de gênero ou artigo.
   */
  headline: (brand: string) => string;
  sub: string;
  cta: string;
  ctaAlt: string;
  /** Itens do menu de navegação da prévia. */
  nav: [string, string, string];
  features: [SegmentFeature, SegmentFeature, SegmentFeature];
  /** Usados na loja e no cardápio. */
  items: [SegmentItem, SegmentItem, SegmentItem, SegmentItem];
  /** Ícone que ocupa o lugar da foto de cada item do catálogo. */
  itemIcon: LucideIcon;
  /** Filtros de categoria da loja / do cardápio. */
  categories: string[];
  /** Linha de conversão da landing page. */
  formTitle: string;
  /** Botão do formulário — é a ação do cartão, não a da página. */
  formCta: string;
  formNote: string;
};

export const segments: Segment[] = [
  {
    id: 'restaurante',
    label: 'Restaurante, bar ou delivery',
    defaultLayout: 'cardapio',
    defaultPalette: 'vinho',
    badge: 'Pedidos pelo WhatsApp',
    headline: (brand) => `${brand}: a cozinha da casa, agora no celular.`,
    sub: 'Cardápio completo, fotos dos pratos e pedido direto no WhatsApp — sem aplicativo para instalar.',
    cta: 'Fazer meu pedido',
    ctaAlt: 'Ver cardápio',
    nav: ['Cardápio', 'Delivery', 'Reservas'],
    features: [
      {
        icon: Truck,
        title: 'Delivery próprio',
        text: 'Entrega na sua região sem a comissão dos aplicativos.',
      },
      {
        icon: UtensilsCrossed,
        title: 'Cardápio sempre atual',
        text: 'Troque pratos e preços você mesmo, em poucos minutos.',
      },
      {
        icon: Clock,
        title: 'Pedido em dois toques',
        text: 'Do cardápio direto para o WhatsApp da cozinha.',
      },
    ],
    items: [
      { name: 'Prato do dia', note: 'Serve uma pessoa', price: 'R$ 35,00' },
      { name: 'Combo para dois', note: 'Dois pratos e bebida', price: 'R$ 70,00' },
      { name: 'Entrada da casa', note: 'Porção para dividir', price: 'R$ 28,00' },
      { name: 'Sobremesa artesanal', note: 'Feita no dia', price: 'R$ 18,00' },
    ],
    itemIcon: UtensilsCrossed,
    categories: ['Mais pedidos', 'Pratos', 'Bebidas', 'Sobremesas'],
    formTitle: 'Peça pelo WhatsApp',
    formCta: 'Enviar pedido',
    formNote: 'Recebemos o pedido e confirmamos o tempo de entrega na hora.',
  },
  {
    id: 'clinica',
    label: 'Clínica ou consultório',
    defaultLayout: 'site',
    defaultPalette: 'esmeralda',
    badge: 'Agendamento online',
    headline: (brand) => `${brand}: cuidado que começa no primeiro contato.`,
    sub: 'Especialidades, horários e agendamento em uma página que transmite confiança antes da primeira consulta.',
    cta: 'Agendar consulta',
    ctaAlt: 'Especialidades',
    nav: ['Especialidades', 'Equipe', 'Convênios'],
    features: [
      {
        icon: CalendarCheck,
        title: 'Agenda online',
        text: 'O paciente escolhe o horário sem ocupar a recepção.',
      },
      {
        icon: Stethoscope,
        title: 'Especialidades claras',
        text: 'Cada atendimento explicado em linguagem de paciente.',
      },
      {
        icon: ShieldCheck,
        title: 'Dados protegidos',
        text: 'Formulários e contatos tratados conforme a LGPD.',
      },
    ],
    items: [
      {
        name: 'Consulta inicial',
        note: 'Avaliação completa',
        price: 'Sob consulta',
      },
      { name: 'Retorno', note: 'Acompanhamento', price: 'Sob consulta' },
      { name: 'Exame de rotina', note: 'Resultado digital', price: 'Sob consulta' },
      {
        name: 'Pacote de acompanhamento',
        note: 'Plano mensal',
        price: 'Sob consulta',
      },
    ],
    itemIcon: Stethoscope,
    categories: ['Consultas', 'Exames', 'Procedimentos'],
    formTitle: 'Solicite seu horário',
    formCta: 'Pedir horário',
    formNote: 'A recepção confirma a data pelo canal que você preferir.',
  },
  {
    id: 'advocacia',
    label: 'Advocacia e consultoria',
    defaultLayout: 'site',
    defaultPalette: 'grafite',
    badge: 'Atendimento sob demanda',
    headline: (brand) => `${brand}: assessoria técnica, linguagem clara.`,
    sub: 'Áreas de atuação, conteúdo que constrói autoridade e um canal direto para o primeiro atendimento.',
    cta: 'Falar com a equipe',
    ctaAlt: 'Áreas de atuação',
    nav: ['Atuação', 'Escritório', 'Artigos'],
    features: [
      {
        icon: Scale,
        title: 'Áreas de atuação',
        text: 'Cada frente de trabalho com escopo e explicação própria.',
      },
      {
        icon: FileText,
        title: 'Conteúdo que gera autoridade',
        text: 'Artigos e pareceres que respondem a dúvida antes da reunião.',
      },
      {
        icon: Headset,
        title: 'Primeiro atendimento',
        text: 'Triagem objetiva do caso, sem promessa de resultado.',
      },
    ],
    items: [
      {
        name: 'Consultoria inicial',
        note: 'Reunião de triagem',
        price: 'Sob consulta',
      },
      {
        name: 'Parecer técnico',
        note: 'Análise documental',
        price: 'Sob consulta',
      },
      { name: 'Acompanhamento mensal', note: 'Empresas', price: 'Sob consulta' },
      { name: 'Contencioso', note: 'Caso a caso', price: 'Sob consulta' },
    ],
    itemIcon: FileText,
    categories: ['Civil', 'Trabalhista', 'Empresarial'],
    formTitle: 'Descreva seu caso',
    formCta: 'Enviar descrição',
    formNote: 'A triagem é confidencial e não cria vínculo de contratação.',
  },
  {
    id: 'varejo',
    label: 'Loja e varejo',
    defaultLayout: 'loja',
    defaultPalette: 'eletrico',
    badge: 'Catálogo completo',
    headline: (brand) => `${brand}: tudo o que você procura, em um só lugar.`,
    sub: 'Catálogo organizado, frete calculado na hora e um checkout curto o bastante para não perder a venda.',
    cta: 'Comprar agora',
    ctaAlt: 'Ver catálogo',
    nav: ['Catálogo', 'Ofertas', 'Entrega'],
    features: [
      {
        icon: Package,
        title: 'Catálogo organizado',
        text: 'Categorias, busca e filtros que acham o produto em segundos.',
      },
      {
        icon: CreditCard,
        title: 'Checkout curto',
        text: 'Pix, cartão e boleto em uma única etapa de pagamento.',
      },
      {
        icon: Truck,
        title: 'Frete calculado',
        text: 'O cliente vê prazo e valor antes de decidir a compra.',
      },
    ],
    items: [
      {
        name: 'Produto em destaque',
        note: 'Mais vendido da semana',
        price: 'R$ 150,00',
      },
      { name: 'Kit promocional', note: 'Três peças', price: 'R$ 240,00' },
      { name: 'Lançamento', note: 'Estoque limitado', price: 'R$ 320,00' },
      { name: 'Clássico da casa', note: 'Reposição semanal', price: 'R$ 90,00' },
    ],
    itemIcon: Package,
    categories: ['Novidades', 'Mais vendidos', 'Promoções'],
    formTitle: 'Avise-me das ofertas',
    formCta: 'Quero receber',
    formNote: 'Um aviso por semana, com as novidades que entraram no estoque.',
  },
  {
    id: 'beleza',
    label: 'Beleza e estética',
    defaultLayout: 'landing',
    defaultPalette: 'violeta',
    badge: 'Agenda aberta',
    headline: (brand) => `${brand}: o cuidado que valoriza o seu tempo.`,
    sub: 'Serviços, pacotes e agenda aberta para quem encontra você pelo Instagram e decide no mesmo instante.',
    cta: 'Agendar horário',
    ctaAlt: 'Ver serviços',
    nav: ['Serviços', 'Pacotes', 'Agenda'],
    features: [
      {
        icon: Sparkles,
        title: 'Serviços e pacotes',
        text: 'Cada procedimento com duração e cuidado pós-atendimento.',
      },
      {
        icon: CalendarCheck,
        title: 'Agenda 24 horas',
        text: 'O horário é marcado mesmo com o salão fechado.',
      },
      {
        icon: Star,
        title: 'Avaliações no Google',
        text: 'As avaliações reais do seu perfil, puxadas direto da fonte.',
      },
    ],
    items: [
      {
        name: 'Atendimento completo',
        note: 'Cerca de 2 horas',
        price: 'R$ 180,00',
      },
      { name: 'Manutenção', note: 'Cerca de 1 hora', price: 'R$ 90,00' },
      { name: 'Pacote mensal', note: 'Quatro sessões', price: 'R$ 320,00' },
      { name: 'Primeira visita', note: 'Avaliação e plano', price: 'R$ 60,00' },
    ],
    itemIcon: Sparkles,
    categories: ['Cabelo', 'Unhas', 'Estética'],
    formTitle: 'Escolha seu horário',
    formCta: 'Confirmar horário',
    formNote: 'Confirmamos por WhatsApp e lembramos você um dia antes.',
  },
  {
    id: 'servicos',
    label: 'Serviços e assistência técnica',
    defaultLayout: 'landing',
    defaultPalette: 'terracota',
    badge: 'Orçamento em minutos',
    headline: (brand) => `${brand}: serviço rápido, feito com garantia.`,
    sub: 'Orçamento em minutos, atendimento por WhatsApp e o histórico de cada chamado registrado do começo ao fim.',
    cta: 'Pedir orçamento',
    ctaAlt: 'Como funciona',
    nav: ['Serviços', 'Cobertura', 'Garantia'],
    features: [
      {
        icon: Wrench,
        title: 'Chamado em minutos',
        text: 'O cliente descreve o problema e já recebe uma estimativa.',
      },
      {
        icon: MapPin,
        title: 'Área de cobertura',
        text: 'Mapa das regiões atendidas, sem deslocamento perdido.',
      },
      {
        icon: BadgeCheck,
        title: 'Garantia por escrito',
        text: 'Prazo e condições visíveis antes de fechar o serviço.',
      },
    ],
    items: [
      { name: 'Visita técnica', note: 'Diagnóstico no local', price: 'R$ 120,00' },
      {
        name: 'Manutenção preventiva',
        note: 'Plano semestral',
        price: 'R$ 300,00',
      },
      { name: 'Instalação', note: 'Com material', price: 'Sob consulta' },
      { name: 'Atendimento de urgência', note: 'Mesmo dia', price: 'Sob consulta' },
    ],
    itemIcon: Wrench,
    categories: ['Instalação', 'Manutenção', 'Urgência'],
    formTitle: 'Peça seu orçamento',
    formCta: 'Enviar solicitação',
    formNote: 'Respondemos em até uma hora, no horário comercial.',
  },
];

/* ═══════════════════════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════════════════════ */

/** Nome usado quando o campo está vazio — a prévia nunca fica em branco. */
export const BRAND_FALLBACK = 'Seu Negócio';

/** Limite do campo de nome: acima disso o título do hero quebra feio. */
export const BRAND_MAX = 28;

/** Nome digitado, ou o reserva. */
export function brandName(input: string): string {
  return input.trim() || BRAND_FALLBACK;
}

/** Iniciais para o símbolo da marca: "Café da Esquina" → "CE". */
export function brandInitials(input: string): string {
  const parts = brandName(input)
    .split(/\s+/)
    .filter((p) => /\p{L}/u.test(p));
  if (parts.length === 0) return 'SN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  const first = parts[0][0];
  const last = parts[parts.length - 1][0];
  return `${first}${last}`.toUpperCase();
}

/** Domínio fictício exibido na barra do navegador da prévia. */
export function brandDomain(input: string): string {
  const slug = brandName(input)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24)
    .replace(/-+$/, '');
  return `${slug || 'seu-negocio'}.com.br`;
}

export function segmentById(id: SegmentId): Segment {
  return segments.find((s) => s.id === id) ?? segments[0];
}

export function paletteById(id: PaletteId): Palette {
  return palettes.find((p) => p.id === id) ?? palettes[0];
}
