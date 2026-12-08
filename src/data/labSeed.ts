import type { PromptLab } from '@/lib/lab/tipos';

/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — OS PROMPTS QUE JÁ ESTAVAM PUBLICADOS
 * ══════════════════════════════════════════════════════════════════
 *
 *  Este arquivo é a BASE INICIAL da biblioteca, não o lugar de
 *  cadastrar prompt novo. Prompt novo entra pelo painel
 *  administrativo (/prompts/admin), que grava no Supabase.
 *
 *  Ele existe por dois motivos:
 *
 *    1. CONTINUIDADE. Estes seis comandos já estavam no ar em
 *       /prompts, vindos do carrossel "Você não precisa de um
 *       ChatGPT melhor" (7 de dezembro de 2026). Eles são conteúdo
 *       real e foram preservados na troca de formato.
 *
 *    2. REDE DE SEGURANÇA. Enquanto o Supabase não estiver
 *       configurado — ou se ele estiver fora do ar —, a biblioteca
 *       mostra esta lista em vez de uma página vazia. Assim que o
 *       banco responde, é ele que manda, e isto aqui deixa de ser
 *       lido. Ver `lib/lab/repositorio.ts`.
 *
 *  Para levar estes prompts para dentro do banco de uma vez, rode o
 *  bloco de INSERT que acompanha `supabase/schema.sql`: ele grava os
 *  mesmos seis com os mesmos códigos e adianta o contador para NW007.
 *
 *  ⚠️  NADA AQUI É FICTÍCIO. Campo que não tinha valor real ficou
 *      vazio de propósito — capa, link do Instagram, resultado
 *      esperado. A interface omite o que está vazio; não preencha
 *      com texto de exemplo só para "ficar completo".
 * ══════════════════════════════════════════════════════════════════
 */

/** Data em que os seis foram ao ar no Instagram. */
const PUBLICADO_EM = '2026-12-07T12:00:00.000Z';

/** Todos vieram do mesmo carrossel e se usam na mesma ferramenta. */
const COMUM = {
  categoria: 'Técnicas de prompt',
  ferramenta: 'ChatGPT',
  capa: '',
  imagens: [] as string[],
  resultado: '',
  instagram: '',
  status: 'publicado' as const,
  criadoEm: PUBLICADO_EM,
};

export const promptsIniciais: PromptLab[] = [
  {
    ...COMUM,
    id: 'seed-nw001',
    codigo: 'NW001',
    titulo: 'Papel e critério',
    descricao:
      'Diga quem a IA é e qual é o critério de sucesso, em vez de só pedir a tarefa.',
    instrucoes:
      'Troque o que está entre colchetes pelo seu caso. Mantenha o critério de tamanho e o fecho pedido: é o que impede a resposta genérica.',
    texto: `Você é do financeiro de uma agência. Escreva um e-mail de cobrança de fatura vencida há 5 dias, pra um cliente antigo. Firme, sem ameaça, até 120 palavras, terminando com uma forma fácil de pagar hoje.`,
  },
  {
    ...COMUM,
    id: 'seed-nw002',
    codigo: 'NW002',
    titulo: 'Mostre um exemplo',
    descricao:
      'Dois exemplos do tom que você quer valem mais do que três parágrafos descrevendo esse tom.',
    instrucoes:
      'Cole dois textos SEUS no lugar dos colchetes — de preferência os que você já aprovou alguma vez. O modelo copia o padrão que enxerga, não o que você descreve.',
    texto: `Estes 2 títulos são o tom que eu quero:
1. [cole um]
2. [cole outro]

Escreva mais 8 no mesmo tom e no mesmo tamanho.`,
  },
  {
    ...COMUM,
    id: 'seed-nw003',
    codigo: 'NW003',
    titulo: 'Contexto que só você tem',
    descricao:
      'Quatro linhas antes de pedir qualquer coisa: para quem é, o que já falhou, a restrição e o veto.',
    instrucoes:
      'Cole este bloco acima do seu pedido. A linha que mais muda a resposta costuma ser a segunda — o que já tentou e não funcionou.',
    texto: `Pra quem é: [idade, cidade, o que a pessoa já sabe]
O que já tentei e não funcionou: [...]
Restrição real: [prazo, orçamento, tamanho, canal]
O que não pode aparecer: [...]`,
  },
  {
    ...COMUM,
    id: 'seed-nw004',
    codigo: 'NW004',
    titulo: 'Peça o formato',
    descricao:
      'Diga a forma da resposta — tabela, número de linhas, colunas — em vez de aceitar o texto corrido.',
    instrucoes:
      'Ajuste as colunas ao seu caso. O "sem introdução e sem conclusão" é o que corta os dois parágrafos de enrolação que vêm por padrão.',
    texto: `Monte uma tabela de 10 linhas com as colunas: tema, formato, gancho de uma linha, chamada final. Sem introdução e sem conclusão.`,
  },
  {
    ...COMUM,
    id: 'seed-nw005',
    codigo: 'NW005',
    titulo: 'Mande ele perguntar antes',
    descricao:
      'Cole no fim de qualquer pedido. Sozinha, esta linha conserta um prompt ruim.',
    instrucoes:
      'Funciona em cima de qualquer pedido, inclusive os mal escritos. Responda as três perguntas antes de deixar a IA escrever.',
    texto: `Antes de escrever, me faça as 3 perguntas que mais mudariam a sua resposta. Espere eu responder.`,
  },
  {
    ...COMUM,
    id: 'seed-nw006',
    codigo: 'NW006',
    titulo: 'O molde das cinco técnicas juntas',
    descricao:
      'A estrutura completa num bloco só: papel, tarefa, contexto, formato e as perguntas que faltam.',
    instrucoes:
      'Este é o esqueleto para qualquer pedido sério. Preencha os colchetes de cima para baixo e não pule a última linha.',
    texto: `PAPEL: você é [quem]
TAREFA: [o que, com número]
CONTEXTO: [pra quem, o que já tentei, a restrição]
FORMATO: [tabela, lista, tamanho]
ANTES DE COMEÇAR: me faça as 3 perguntas que faltam`,
  },
];
