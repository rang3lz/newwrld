/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD — O MATERIAL DOS CARROSSÉIS (/prompts)
 * ══════════════════════════════════════════════════════════════════
 *
 *  Este é o ÚNICO arquivo que se edita para mudar o que aparece no
 *  painel. Ele guarda os prompts prometidos nos carrosséis do
 *  Instagram — aquilo que antes ia por DM, um a um.
 *
 *  Como funciona o ciclo:
 *    1. o carrossel pede "comenta PROMPT";
 *    2. em vez do texto na DM, vai o link do painel;
 *    3. quem abre se cadastra (nome, e-mail, telefone) e recebe o
 *       material — e o cadastro chega como lead por e-mail.
 *
 *  ── Como publicar o material de um post novo ──────────────────────
 *  Acrescente uma POSTAGEM no topo de `postagens` (a lista é exibida
 *  do mais novo para o mais antigo) com:
 *
 *    data     'AAAA-MM-DD' — o dia da publicação no Instagram
 *    titulo   o nome do carrossel, como o seguidor vai reconhecer
 *    resumo   uma linha dizendo o que ele leva daqui
 *    prompts  os blocos copiáveis, na ordem do carrossel
 *
 *  Cada prompt tem `titulo`, `quando` (a situação em que se usa) e
 *  `texto` — o texto é copiado EXATAMENTE como está escrito aqui,
 *  nada é montado em volta. O que você escrever é o que a pessoa
 *  cola no ChatGPT.
 *
 *  ⚠️  O painel é aberto a quem tem o link: não há senha, e o
 *      cadastro não é barreira de segurança — é captação. Tudo que
 *      estiver aqui é público para quem souber o endereço. Nunca
 *      coloque aqui material de cliente ou coisa que não possa
 *      circular.
 * ══════════════════════════════════════════════════════════════════
 */

export type Prompt = {
  /** Chave estável de renderização, única dentro da postagem. */
  id: string;
  /** Nome curto da técnica, como aparece no cartão. */
  titulo: string;
  /** A situação de uso, em uma linha. */
  quando: string;
  /** O texto copiado — exatamente como será colado no ChatGPT. */
  texto: string;
};

export type Postagem = {
  /** Chave estável; use o mesmo slug da pasta do carrossel. */
  id: string;
  /** Data da publicação, 'AAAA-MM-DD'. */
  data: string;
  titulo: string;
  resumo: string;
  /** Fecho opcional: o molde, o resumo, o próximo passo. */
  fecho?: {
    titulo: string;
    texto: string;
  };
  prompts: Prompt[];
};

/* ═══════════════════════════════════════════════════════════════════
   AS POSTAGENS — a mais nova primeiro
   ═══════════════════════════════════════════════════════════════════ */

export const postagens: Postagem[] = [
  {
    id: '2026-12-07-chatgpt-errado',
    data: '2026-12-07',
    titulo: 'Você não precisa de um ChatGPT melhor',
    resumo:
      'As 5 técnicas do carrossel, com os prompts prontos para copiar e colar.',
    prompts: [
      {
        id: 'papel-e-criterio',
        titulo: '1 · Papel e critério',
        quando: 'Em vez de "escreve um e-mail de cobrança".',
        texto: `Você é do financeiro de uma agência. Escreva um e-mail de cobrança de fatura vencida há 5 dias, pra um cliente antigo. Firme, sem ameaça, até 120 palavras, terminando com uma forma fácil de pagar hoje.`,
      },
      {
        id: 'mostre-um-exemplo',
        titulo: '2 · Mostre um exemplo',
        quando: 'Cole junto com o pedido, com os seus próprios exemplos.',
        texto: `Estes 2 títulos são o tom que eu quero:
1. [cole um]
2. [cole outro]

Escreva mais 8 no mesmo tom e no mesmo tamanho.`,
      },
      {
        id: 'contexto-que-so-voce-tem',
        titulo: '3 · Contexto que só você tem',
        quando: 'Quatro linhas antes de pedir qualquer coisa.',
        texto: `Pra quem é: [idade, cidade, o que a pessoa já sabe]
O que já tentei e não funcionou: [...]
Restrição real: [prazo, orçamento, tamanho, canal]
O que não pode aparecer: [...]`,
      },
      {
        id: 'peca-o-formato',
        titulo: '4 · Peça o formato',
        quando: 'Em vez de "me dá ideias de conteúdo".',
        texto: `Monte uma tabela de 10 linhas com as colunas: tema, formato, gancho de uma linha, chamada final. Sem introdução e sem conclusão.`,
      },
      {
        id: 'mande-ele-perguntar-antes',
        titulo: '5 · Mande ele perguntar antes',
        quando:
          'Cole no fim de qualquer pedido. Sozinha, essa conserta um prompt ruim.',
        texto: `Antes de escrever, me faça as 3 perguntas que mais mudariam a sua resposta. Espere eu responder.`,
      },
    ],
    fecho: {
      titulo: 'O molde das 5 juntas',
      texto: `PAPEL: você é [quem]
TAREFA: [o que, com número]
CONTEXTO: [pra quem, o que já tentei, a restrição]
FORMATO: [tabela, lista, tamanho]
ANTES DE COMEÇAR: me faça as 3 perguntas que faltam`,
    },
  },
];

/* ═══════════════════════════════════════════════════════════════════
   TEXTOS DA PÁGINA
   ═══════════════════════════════════════════════════════════════════ */

export const promptsCopy = {
  eyebrow: 'Material dos carrosséis',
  headlineLead: 'Os prompts',
  headlineAccent: 'prontos.',
  descricao:
    'Tudo que a gente promete nos carrosséis fica aqui, pronto para copiar e colar. Sem precisar pedir na DM.',
  vazio:
    'O material do próximo carrossel aparece aqui assim que o post for ao ar.',
  assinatura: 'Tecnologia • Estratégia • Inovação',
} as const;

/** Textos do cadastro que abre o painel. */
export const cadastroCopy = {
  eyebrow: 'Acesso ao material',
  titulo: 'Para onde eu te mando o próximo?',
  descricao:
    'Preencha e o material abre na hora. É também assim que eu te aviso quando sair um prompt novo.',
  botao: 'Abrir o material',
  consentimento:
    'Ao continuar, você concorda em receber contato da NEW WRLD e com o uso dos seus dados conforme a',
} as const;

/**
 * Assunto do e-mail que chega com o cadastro.
 *
 * Diferente do assunto do formulário de contato (ver
 * `forms.extraFields.subject` em `config/site.ts`) de propósito: é o
 * que separa, na caixa de entrada, o lead que veio do Instagram do
 * pedido de orçamento que veio do site.
 */
export const assuntoLead = 'Novo lead pelo painel de prompts — NEW WRLD';

/** Chave do registro local que dispensa o cadastro nas próximas visitas. */
export const chaveCadastro = 'newwrld:prompts-cadastro';

/** Metadados da rota — consumidos pelo `useDocumentHead`. */
export const promptsMeta = {
  path: '/prompts',
  title: 'Prompts prontos — NEW WRLD',
  description:
    'O material dos carrosséis da NEW WRLD: prompts prontos para copiar e colar.',
} as const;

/* ═══════════════════════════════════════════════════════════════════
   Helpers derivados — não precisam ser editados.
   ═══════════════════════════════════════════════════════════════════ */

/** 'AAAA-MM-DD' → '7 de dezembro de 2026'. */
export function dataPorExtenso(iso: string): string {
  const [ano, mes, dia] = iso.split('-').map(Number);
  if (!ano || !mes || !dia) return iso;
  /* `new Date(iso)` leria a string como UTC e, no fuso do Brasil,
     devolveria o dia anterior. Montando a data por partes isso não
     acontece: os números entram como hora local. */
  return new Date(ano, mes - 1, dia).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Total de prompts publicados, para o contador do cabeçalho. */
export const totalPrompts = postagens.reduce(
  (soma, post) => soma + post.prompts.length,
  0,
);
