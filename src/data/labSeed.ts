import type { PromptLab } from '@/lib/lab/tipos';

/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — O PROMPT QUE JÁ ESTAVA PUBLICADO
 * ══════════════════════════════════════════════════════════════════
 *
 *  Este arquivo é a BASE INICIAL da biblioteca, não o lugar de
 *  cadastrar prompt novo. Prompt novo entra pelo painel
 *  administrativo (/prompts/admin), que grava no Supabase.
 *
 *  Ele existe por dois motivos:
 *
 *    1. CONTINUIDADE. O conteúdo veio do carrossel "Você está usando
 *       o ChatGPT errado" (7 de dezembro de 2026). As cinco técnicas
 *       que ele ensina estavam aqui como cinco comandos soltos, mais
 *       o molde que os reunia — seis cartões no total. Agora são UM
 *       SÓ: um bloco que a pessoa copia inteiro e envia de uma vez,
 *       que é como o prompt de fato se usa. Nenhum texto foi
 *       inventado no caminho; o que havia foi reunido.
 *
 *    2. REDE DE SEGURANÇA. Enquanto o Supabase não estiver
 *       configurado — ou se ele estiver fora do ar —, a biblioteca
 *       mostra esta lista em vez de uma página vazia. Assim que o
 *       banco responde, é ele que manda, e isto aqui deixa de ser
 *       lido. Ver `lib/lab/repositorio.ts`.
 *
 *  Para levar este prompt para dentro do banco, rode o bloco de
 *  INSERT que acompanha `supabase/schema.sql`: ele grava o mesmo
 *  texto com o mesmo código e adianta o contador para NW002.
 *
 *  A CAPA é o próprio cartaz do carrossel de origem, recortado em
 *  16:10 a partir do primeiro slide publicado
 *  (`carrossel inst/carrosseis/2026-12-07-chatgpt-errado/publicar/01.png`,
 *  fora do Git). É ela que diz, sem legenda nenhuma, de qual post
 *  este prompt saiu.
 *
 *  ⚠️  NADA AQUI É FICTÍCIO. Campo que não tinha valor real ficou
 *      vazio de propósito — link do Instagram, resultado esperado.
 *      A interface omite o que está vazio; não preencha com texto de
 *      exemplo só para "ficar completo".
 * ══════════════════════════════════════════════════════════════════
 */

/** Data em que o carrossel de origem foi ao ar no Instagram. */
const PUBLICADO_EM = '2026-12-07T12:00:00.000Z';

export const promptsIniciais: PromptLab[] = [
  {
    id: 'seed-nw001',
    codigo: 'NW001',
    titulo: 'O pedido completo, num bloco só',
    descricao:
      'As cinco técnicas do carrossel reunidas: papel, contexto, exemplo, ' +
      'formato e as perguntas que faltam. Copie inteiro e envie de uma vez.',
    categoria: 'Técnicas de prompt',
    ferramenta: 'ChatGPT, Claude ou Gemini',
    capa: '/lab/nw001-carrossel-chatgpt-errado.webp',
    imagens: [],
    instrucoes:
      'Copie o bloco inteiro e cole de uma vez só no chat — ele não é ' +
      'para ser enviado em partes.\n\n' +
      'Preencha os colchetes de cima para baixo, com as suas palavras. ' +
      'Linha que não se aplica ao seu caso pode ser apagada; as duas que ' +
      'mais mudam a resposta são o que você já tentou e não funcionou, e ' +
      'os exemplos do tom que você quer — cole textos SEUS ali, de ' +
      'preferência os que você já aprovou alguma vez.\n\n' +
      'Não apague a última linha. É ela que faz a IA perguntar antes de ' +
      'escrever, e sozinha ela conserta um pedido mal feito. Responda as ' +
      'três perguntas e só então deixe a resposta vir.',
    texto: `PAPEL
Você é [quem: cargo, área, há quanto tempo faz isso].

TAREFA
[o que você quer, com número: 10 títulos, 1 e-mail, uma tabela de 5 linhas]

CRITÉRIO DE SUCESSO
[o que faz essa resposta prestar: tamanho, tom, o que ela precisa conseguir]

CONTEXTO
Pra quem é: [idade, cidade, o que a pessoa já sabe]
O que já tentei e não funcionou: [...]
Restrição real: [prazo, orçamento, tamanho, canal]
O que não pode aparecer: [...]

O TOM QUE EU QUERO
1. [cole um texto seu]
2. [cole outro]

FORMATO DA RESPOSTA
[tabela com as colunas X, Y e Z / lista de 10 itens / e-mail de até 120 palavras]
Sem introdução e sem conclusão.

ANTES DE COMEÇAR
Me faça as 3 perguntas que mais mudariam a sua resposta e espere eu responder.`,
    resultado: '',
    instagram: '',
    status: 'publicado',
    criadoEm: PUBLICADO_EM,
  },
];
