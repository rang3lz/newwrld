import type { LucideIcon } from 'lucide-react';
import {
  Award,
  BadgeCheck,
  Blocks,
  Compass,
  Cpu,
  Fingerprint,
  Gauge,
  HeartHandshake,
  Lightbulb,
  LineChart,
  MessagesSquare,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import artCardapio from '@/assets/images/nfc-art-cardapio-digital.webp';
import artCartao from '@/assets/images/nfc-art-cartao-visita.webp';
import artGoogle from '@/assets/images/nfc-art-placa-google.webp';
import artInstagram from '@/assets/images/nfc-art-placa-instagram.webp';
import artSolucoes from '@/assets/images/nfc-art-solucoes-personalizadas.webp';

/* ═══════════════════════════════════════════════════════════════════
   PILARES — seção "Sobre nós"
   ═══════════════════════════════════════════════════════════════════ */

export type Pillar = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const pillars: Pillar[] = [
  {
    title: 'Inovação contínua',
    description:
      'Acompanhamos o que muda e testamos antes de recomendar. O que entra no seu projeto já passou pelo nosso filtro.',
    icon: Lightbulb,
  },
  {
    title: 'Tecnologia inteligente',
    description:
      'Ferramenta certa para o problema certo. Nada de complexidade que o seu time não vá sustentar depois.',
    icon: Cpu,
  },
  {
    title: 'Estratégia personalizada',
    description:
      'Partimos do seu contexto, não de um modelo pronto. Cada decisão tem um porquê ligado ao seu negócio.',
    icon: Target,
  },
  {
    title: 'Evolução dos negócios',
    description:
      'A entrega é o começo. Acompanhamos o uso real e ajustamos o que precisa ser ajustado.',
    icon: TrendingUp,
  },
];

/* ═══════════════════════════════════════════════════════════════════
   MÉTODO — linha do tempo em cinco etapas
   ═══════════════════════════════════════════════════════════════════ */

export type Step = {
  number: string;
  title: string;
  description: string;
  /** Entregáveis típicos da etapa. */
  outputs: string[];
  icon: LucideIcon;
};

export const method: Step[] = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Entendemos seu negócio, seus desafios e seus objetivos.',
    outputs: ['Reunião inicial', 'Levantamento', 'Leitura do cenário'],
    icon: Compass,
  },
  {
    number: '02',
    title: 'Estratégia',
    description: 'Desenvolvemos um plano personalizado para sua realidade.',
    outputs: ['Escopo', 'Prioridades', 'Direção criativa'],
    icon: LineChart,
  },
  {
    number: '03',
    title: 'Desenvolvimento',
    description: 'Transformamos a estratégia em soluções criativas e tecnológicas.',
    outputs: ['Design', 'Construção', 'Validações'],
    icon: Blocks,
  },
  {
    number: '04',
    title: 'Implementação',
    description: 'Colocamos o projeto em prática, com atenção aos detalhes.',
    outputs: ['Publicação', 'Testes', 'Ajustes finais'],
    icon: Rocket,
  },
  {
    number: '05',
    title: 'Evolução',
    description:
      'Acompanhamos os resultados e identificamos oportunidades de melhoria.',
    outputs: ['Acompanhamento', 'Melhorias', 'Novos ciclos'],
    icon: Sparkles,
  },
];

/* ═══════════════════════════════════════════════════════════════════
   DIFERENCIAIS
   ═══════════════════════════════════════════════════════════════════ */

export type Differential = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const differentials: Differential[] = [
  {
    title: 'Soluções personalizadas',
    description: 'Projeto desenhado a partir do seu contexto, não de um modelo.',
    icon: Fingerprint,
  },
  {
    title: 'Atendimento próximo',
    description: 'Interlocução direta, sem camadas entre você e quem executa.',
    icon: MessagesSquare,
  },
  {
    title: 'Design de alto padrão',
    description: 'Acabamento visual cuidado em cada tela e cada peça impressa.',
    icon: Award,
  },
  {
    title: 'Tecnologia aplicada',
    description: 'Tecnologia a serviço do negócio — nunca o contrário.',
    icon: Cpu,
  },
  {
    title: 'Visão estratégica',
    description: 'Cada decisão responde a um objetivo claro do seu negócio.',
    icon: Target,
  },
  {
    title: 'Foco na experiência',
    description: 'O cliente do seu cliente no centro de cada escolha.',
    icon: HeartHandshake,
  },
  {
    title: 'Compromisso com a qualidade',
    description: 'Revisão, teste e refino antes de qualquer entrega.',
    icon: BadgeCheck,
  },
  {
    title: 'Físico e digital integrados',
    description: 'Peças NFC e presença online conversando no mesmo sistema.',
    icon: Gauge,
  },
];

/* ═══════════════════════════════════════════════════════════════════
   PRODUTOS NFC
   ═══════════════════════════════════════════════════════════════════ */

/**
 * `art` é a arte oficial da peça, no formato vertical em que foi
 * produzida (4:5, com o título gravado). É usada inteira na galeria
 * da seção NFC. A versão recortada só do produto, para a capa dos
 * cards de portfólio, é gerada em paralelo pelo pipeline de imagens
 * e vive em `src/data/projects.ts`.
 */
export const nfcProducts = [
  {
    title: 'Placas de avaliações do Google',
    description:
      'O cliente aproxima o celular e chega direto na tela de avaliação do seu perfil.',
    art: artGoogle,
    alt: 'Arte da placa NFC de avaliações do Google, em acrílico iluminado em azul.',
  },
  {
    title: 'Placas inteligentes para Instagram',
    description:
      'Um toque abre o seu perfil e sugere o seguir, sem o cliente precisar procurar.',
    art: artInstagram,
    alt: 'Arte da placa NFC para Instagram, em acrílico iluminado em azul.',
  },
  {
    title: 'Cartões de visita NFC personalizados',
    description:
      'Contato, redes e portfólio transmitidos por aproximação, sem aplicativo.',
    art: artCartao,
    alt: 'Arte do cartão de visita NFC preto fosco com a marca NEW WRLD.',
  },
  {
    title: 'Cardápios digitais por aproximação',
    description:
      'Cardápio sempre atualizado, acessado na mesa e editável a qualquer momento.',
    art: artCardapio,
    alt: 'Arte do cardápio digital por aproximação: placa NFC ao lado de um celular com o cardápio aberto.',
  },
  {
    title: 'Soluções NFC personalizadas',
    description:
      'Peças sob medida para o fluxo de atendimento específico da sua empresa.',
    art: artSolucoes,
    alt: 'Arte das soluções NFC personalizadas: peça quadrada iluminada com o símbolo da chama NEW WRLD.',
  },
];

/* ═══════════════════════════════════════════════════════════════════
   PERGUNTAS FREQUENTES
   ═══════════════════════════════════════════════════════════════════

   As respostas são institucionais e propositalmente não citam preços,
   prazos ou garantias — esses pontos dependem de cada projeto e são
   tratados diretamente com o cliente.
   ═══════════════════════════════════════════════════════════════════ */

export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: 'Quais serviços a NEW WRLD oferece?',
    answer:
      'Atuamos em desenvolvimento de sites, e-commerce, branding e identidade visual, marketing digital, inteligência artificial e automação, tecnologia NFC, estratégia comercial e presença digital. Os serviços podem ser contratados de forma isolada ou combinados em um projeto único, conforme a necessidade do negócio.',
  },
  {
    question: 'Como funciona a contratação?',
    answer:
      'Começa por uma conversa. Entendemos seu contexto, seus objetivos e o que já existe hoje. A partir daí apresentamos uma proposta com escopo, etapas e condições específicas para o seu caso. Nada é fechado antes de você ter clareza sobre o que será entregue.',
  },
  {
    question: 'Vocês atendem empresas de qualquer segmento?',
    answer:
      'Sim. Nosso método parte sempre do diagnóstico, o que nos permite trabalhar com negócios de diferentes portes e áreas de atuação. O que muda de um projeto para outro é a estratégia, não a qualidade do acabamento.',
  },
  {
    question: 'É possível contratar apenas um serviço?',
    answer:
      'Sim. Você pode contratar um serviço específico — um site, uma identidade visual ou uma solução NFC, por exemplo. Quando faz sentido, indicamos como aquele serviço se conecta aos demais, mas a decisão de ampliar o escopo é sempre sua.',
  },
  {
    question: 'Como funcionam as soluções NFC?',
    answer:
      'NFC é uma tecnologia de comunicação por aproximação já presente na maioria dos smartphones atuais. Programamos um chip dentro de uma placa, cartão ou peça personalizada; quando o celular se aproxima, ele abre automaticamente o destino configurado — uma página de avaliação, um perfil, um cardápio ou um cartão de contato. Não é preciso instalar aplicativo nem digitar endereço.',
  },
  {
    question: 'Quanto custa desenvolver um projeto?',
    answer:
      'O investimento depende do escopo, da complexidade e do nível de personalização. Por isso não trabalhamos com tabela fixa: avaliamos o seu caso e apresentamos uma proposta com os valores detalhados, para que você saiba exatamente o que está contratando.',
  },
  {
    question: 'Vocês oferecem suporte após a entrega?',
    answer:
      'A continuidade faz parte do nosso método — a etapa de evolução existe justamente para isso. O formato e as condições desse acompanhamento são definidos junto com você na proposta de cada projeto.',
  },
];
