/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD — BIBLIOTECA DE PROMPTS DAS ARTES (/prompts)
 * ══════════════════════════════════════════════════════════════════
 *
 *  Este é o ÚNICO arquivo que se edita para mudar o que aparece na
 *  página /prompts. Ela é um ARQUIVO DE TRABALHO interno: guarda os
 *  comandos que geram as cenas 3D usadas nos carrosséis do Instagram
 *  e os entrega prontos para copiar e colar no ChatGPT.
 *
 *  Não é página do site institucional nem da página de links — não
 *  entra em menu, em sitemap nem em robots. Mora no mesmo deploy
 *  apenas porque é o mesmo projeto e o mesmo sistema de design.
 *
 *  ── Como acrescentar um prompt ────────────────────────────────────
 *  1. Crie (ou escolha) o grupo do carrossel em `grupos`.
 *  2. Acrescente um item em `prompts` com `arquivo`, `resumo`,
 *     `formato`, `uso` e `assunto`.
 *  3. `assunto` leva SÓ o assunto da cena. O bloco técnico comum
 *     vive em `blocoBase` e a página o cola na frente na hora de
 *     copiar — assim uma mudança de paleta ou de iluminação se faz
 *     em um lugar só e vale para todos os prompts.
 *
 *  ⚠️  O pipeline que monta as peças está em `social/`. Os nomes em
 *      `arquivo` são os que os scripts procuram dentro de
 *      `social/arte/` — mudar um nome aqui sem mudar lá quebra a
 *      montagem da peça.
 * ══════════════════════════════════════════════════════════════════
 */

/** Proporção pedida no gerador. */
export type PromptFormato = '2:3' | '1:1';

/** Papel da imagem dentro da peça. */
export type PromptUso = 'fundo' | 'heroi';

/** `pronto` = o arquivo já está em `social/arte/`. */
export type PromptStatus = 'pronto' | 'a-gerar';

export type Prompt = {
  /** Chave estável de renderização. */
  id: string;
  /** Nome exato do arquivo a salvar em `social/arte/`. */
  arquivo: string;
  /** O que a imagem é, em uma linha. */
  resumo: string;
  formato: PromptFormato;
  uso: PromptUso;
  status: PromptStatus;
  /** Só o assunto da cena — sem o bloco base. */
  assunto: string;
};

export type PromptGrupo = {
  id: string;
  /** Título do grupo: o carrossel, ou "Reutilizáveis". */
  titulo: string;
  /** Uma linha dizendo a que o grupo serve. */
  contexto: string;
  prompts: Prompt[];
};

/* ═══════════════════════════════════════════════════════════════════
   O BLOCO BASE
   Vai na frente de todo prompt. É ele que mantém as peças parecendo
   uma família: mesma paleta, mesma luz, mesmo enquadramento.
   ═══════════════════════════════════════════════════════════════════ */

export const blocoBase = `Render 3D fotorrealista, qualidade de estúdio cinematográfico.
Fundo preto absoluto (#000000). Paleta restrita a azul elétrico
#2563EB, azul profundo #0B3D91 e branco #F8FAFC — nenhuma outra cor.
Iluminação volumétrica azul, reflexos suaves em superfície escura
polida, leve névoa, partículas de luz no ar. Objeto centralizado
com espaço vazio em volta. SEM TEXTO, SEM LOGOTIPO, SEM MARCA
D'ÁGUA.`;

/**
 * Linha de continuidade da SEGUNDA imagem em diante, na mesma
 * conversa. É o que impede a terceira arte de sair de outro mundo.
 */
export const linhaContinuidade =
  'Mantenha a mesma linguagem visual, paleta e iluminação da imagem anterior.';

/** Fecho do prompt, com a proporção pedida. */
export function linhaFormato(formato: PromptFormato): string {
  return formato === '2:3'
    ? 'Formato retrato 2:3.'
    : 'Formato quadrado 1:1.';
}

/**
 * Monta o texto que vai para a área de transferência.
 *
 * `continuacao` troca o bloco base pela linha de continuidade: é o
 * formato certo a partir da segunda imagem da mesma conversa, quando
 * repetir o bloco inteiro só faz o gerador perder o fio.
 */
export function montarPrompt(prompt: Prompt, continuacao = false): string {
  const cabeca = continuacao ? linhaContinuidade : blocoBase;
  return `${cabeca}\n\n${prompt.assunto}\n\n${linhaFormato(prompt.formato)}`;
}

/* ═══════════════════════════════════════════════════════════════════
   AS REGRAS QUE NÃO MUDAM
   ═══════════════════════════════════════════════════════════════════ */

export const regras = [
  {
    titulo: 'Fundo preto, nunca transparente',
    texto:
      'O gerador não entrega alfa confiável. E o preto é melhor mesmo: a composição usa máscara de borda e o preto funde no escuro da peça sem recorte nenhum.',
  },
  {
    titulo: 'Sem texto, sem logo, sem marca d’água',
    texto:
      'Toda a tipografia entra depois, pelo template. Letra dentro da imagem estraga a peça e não tem conserto no recorte.',
  },
  {
    titulo: 'Objeto centralizado, com folga',
    texto:
      'Se o objeto encosta na borda, o esfumaçado das laterais corta ele pela metade.',
  },
  {
    titulo: 'Paleta travada',
    texto:
      'Azul elétrico #2563EB, azul profundo #0B3D91, branco suave #F8FAFC e preto. Nada de laranja, verde ou roxo.',
  },
  {
    titulo: 'Tudo na mesma conversa',
    texto:
      'Da segunda imagem em diante, use o botão de continuação. É a repetição da mesma conversa que mantém a família visual.',
  },
] as const;

/* ═══════════════════════════════════════════════════════════════════
   OS PROMPTS, POR CARROSSEL
   ═══════════════════════════════════════════════════════════════════ */

export const grupos: PromptGrupo[] = [
  {
    id: 'site-nao-e-cartao-de-visita',
    titulo: 'Seu site não é um cartão de visita',
    contexto: 'Topo de funil — autoridade. Nega algo que o leitor acredita.',
    prompts: [
      {
        id: 'cena-cartao-desfaz',
        arquivo: 'cena-cartao-desfaz.png',
        resumo: 'Cena de capa: o cartão virando luz',
        formato: '2:3',
        uso: 'fundo',
        status: 'a-gerar',
        assunto: `Um cartão de visita de papel branco flutuando na vertical, se
desfazendo pela borda direita em milhares de partículas de luz azul
que sobem como brasa. Metade ainda é papel sólido, metade já virou
luz. Profundidade de campo rasa.`,
      },
      {
        id: 'cena-vitrine-noite',
        arquivo: 'cena-vitrine-noite.png',
        resumo: 'A loja fechada com um letreiro aceso',
        formato: '2:3',
        uso: 'fundo',
        status: 'a-gerar',
        assunto: `A fachada de uma loja pequena fechada à noite, vista de frente,
escura — e dentro dela um único letreiro azul aceso, projetando luz
na calçada molhada. Rua vazia, reflexo no asfalto.`,
      },
    ],
  },

  {
    id: 'a-busca-parou-de-devolver-links',
    titulo: 'A busca parou de devolver links',
    contexto: 'Busca com IA: a resposta substituiu a lista de resultados.',
    prompts: [
      {
        id: 'cena-busca-holo',
        arquivo: 'cena-busca-holo.png',
        resumo: 'Cena de capa: a barra de busca holográfica',
        formato: '2:3',
        uso: 'fundo',
        status: 'a-gerar',
        assunto: `Uma barra de busca holográfica flutuando no ar, vazia e acesa em
azul. Abaixo dela, em vez de uma lista de resultados, um único
painel de vidro brilhante, sozinho. Os outros resultados aparecem
atrás, apagados e desfocados, se dissolvendo.`,
      },
      {
        id: 'cena-mao-celular-resposta',
        arquivo: 'cena-mao-celular-resposta.png',
        resumo: 'A mão com o celular que responde em luz',
        formato: '2:3',
        uso: 'fundo',
        status: 'a-gerar',
        assunto: `Uma mão segurando um smartphone na diagonal, tela virada para a
câmera, exibindo apenas blocos de luz azul abstratos (sem texto
legível). Da tela sobem linhas finas de luz formando uma rede.
Mesa escura polida ao fundo.`,
      },
    ],
  },

  {
    id: 'nunca-contrate-uma-agencia-que',
    titulo: 'Nunca contrate uma agência que…',
    contexto: 'Consideração — critério de escolha. Clima de decisão.',
    prompts: [
      {
        id: 'cena-contrato',
        arquivo: 'cena-contrato.png',
        resumo: 'Cena de capa: o contrato sob a luz dura',
        formato: '2:3',
        uso: 'fundo',
        status: 'a-gerar',
        assunto: `Um contrato de papel sobre uma mesa escura polida, com uma caneta
de metal pousada em cima, iluminado por uma única luz azul vinda de
cima em ângulo. Sombra longa e dura. Clima de decisão.`,
      },
      {
        id: 'cena-duas-portas',
        arquivo: 'cena-duas-portas.png',
        resumo: 'As duas portas, uma acesa',
        formato: '2:3',
        uso: 'fundo',
        status: 'a-gerar',
        assunto: `Duas portas idênticas de vidro fosco num corredor escuro, uma
levemente entreaberta deixando escapar luz azul intensa, a outra
fechada e apagada. Simetria, perspectiva frontal.`,
      },
    ],
  },

  {
    id: 'placa-nfc-avaliacao-google',
    titulo: 'A placa que vira avaliação no Google',
    contexto: 'Produto — a placa NFC de avaliação. Objeto em primeiro plano.',
    prompts: [
      {
        id: 'cena-placa-balcao',
        arquivo: 'cena-placa-balcao.png',
        resumo: 'Cena de capa: a placa no balcão, de noite',
        formato: '2:3',
        uso: 'fundo',
        status: 'a-gerar',
        assunto: `Uma placa quadrada de acrílico escuro apoiada num balcão de pedra
polida, iluminada por uma luz azul rasante. Ao redor, o ambiente
de um estabelecimento fechado à noite, fora de foco. A superfície
da placa reflete a luz como vidro.`,
      },
      {
        id: 'heroi-estrelas',
        arquivo: 'heroi-estrelas.png',
        resumo: 'As cinco estrelas de vidro',
        formato: '1:1',
        uso: 'heroi',
        status: 'a-gerar',
        assunto: `Cinco estrelas tridimensionais de vidro azul translúcido e
luminoso, alinhadas em arco e flutuando sobre uma base circular
com anéis de luz. A última estrela acendendo mais forte que as
outras. Vista em três quartos.`,
      },
    ],
  },

  {
    id: 'reutilizaveis',
    titulo: 'Reutilizáveis',
    contexto: 'Objetos soltos. Servem de herói em qualquer carrossel.',
    prompts: [
      {
        id: 'heroi-grafico',
        arquivo: 'heroi-grafico.png',
        resumo: 'Gráfico de barras de vidro',
        formato: '1:1',
        uso: 'heroi',
        status: 'a-gerar',
        assunto: `Um gráfico de barras tridimensional feito de vidro azul translúcido
e luminoso, barras em ordem crescente, flutuando sobre uma base
circular com anéis de luz. Vista em três quartos.`,
      },
      {
        id: 'heroi-engrenagens',
        arquivo: 'heroi-engrenagens.png',
        resumo: 'Engrenagens com trilhas de dados',
        formato: '1:1',
        uso: 'heroi',
        status: 'a-gerar',
        assunto: `Três engrenagens de vidro azul luminoso encaixadas, flutuando, com
trilhas de luz passando pelos dentes como se fossem dados em
movimento.`,
      },
      {
        id: 'heroi-rede',
        arquivo: 'heroi-rede.png',
        resumo: 'O globo de dados',
        formato: '1:1',
        uso: 'heroi',
        status: 'a-gerar',
        assunto: `Uma esfera feita de pontos de luz azul ligados por linhas finas,
como um globo de dados, flutuando sobre uma superfície espelhada.`,
      },
      {
        id: 'heroi-ampulheta',
        arquivo: 'heroi-ampulheta.png',
        resumo: 'A ampulheta de luz',
        formato: '1:1',
        uso: 'heroi',
        status: 'a-gerar',
        assunto: `Uma ampulheta de vidro flutuando, com areia feita de partículas de
luz azul caindo. A metade de baixo quase cheia.`,
      },
    ],
  },

  {
    id: 'em-uso',
    titulo: 'Já em uso nas peças',
    contexto:
      'Recortes feitos a partir dos renders que já existiam em Imagens/. Não nasceram de prompt — estão aqui para você saber o que já tem.',
    prompts: [
      {
        id: 'heroi-lampada-holo',
        arquivo: 'heroi-lampada-holo.png',
        resumo: 'A lâmpada holográfica da marca',
        formato: '1:1',
        uso: 'heroi',
        status: 'pronto',
        assunto: `Uma lâmpada incandescente holográfica flutuando, filamento aceso em
azul elétrico, envolta em anéis finos de luz e partículas subindo
como brasa. Vidro translúcido com reflexos frios.`,
      },
      {
        id: 'heroi-nfc-cartoes',
        arquivo: 'heroi-nfc-cartoes.png',
        resumo: 'Os cartões NFC empilhados',
        formato: '1:1',
        uso: 'heroi',
        status: 'pronto',
        assunto: `Três cartões escuros de acabamento fosco flutuando levemente
desalinhados, com o símbolo de aproximação gravado em azul
luminoso em um deles. Bordas finas refletindo luz azul.`,
      },
      {
        id: 'heroi-laptop',
        arquivo: 'heroi-laptop.png',
        resumo: 'O laptop aberto',
        formato: '1:1',
        uso: 'heroi',
        status: 'pronto',
        assunto: `Um laptop fino aberto sobre uma superfície escura polida, tela
exibindo apenas blocos de luz azul abstratos (sem texto legível),
projetando reflexo azul na mesa. Vista em três quartos.`,
      },
      {
        id: 'heroi-podio',
        arquivo: 'heroi-podio.png',
        resumo: 'O pódio de vidro',
        formato: '1:1',
        uso: 'heroi',
        status: 'pronto',
        assunto: `Um pódio de três degraus feito de vidro azul translúcido e
luminoso, flutuando sobre uma base circular com anéis de luz. O
degrau mais alto acendendo mais forte. Vista em três quartos.`,
      },
      {
        id: 'heroi-cidade',
        arquivo: 'heroi-cidade.png',
        resumo: 'A cidade em miniatura',
        formato: '1:1',
        uso: 'heroi',
        status: 'pronto',
        assunto: `Uma maquete de cidade em miniatura feita de vidro azul luminoso,
prédios de alturas variadas, flutuando sobre uma base circular com
anéis de luz e leve névoa na base.`,
      },
      {
        id: 'heroi-nfc-toque',
        arquivo: 'heroi-nfc-toque.png',
        resumo: 'O toque de aproximação',
        formato: '1:1',
        uso: 'heroi',
        status: 'pronto',
        assunto: `Uma mão aproximando um smartphone de uma placa escura, com ondas
concêntricas de luz azul saindo do ponto de contato. Fundo escuro,
foco no gesto.`,
      },
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════════
   QUANDO A IMAGEM SAI ERRADA
   ═══════════════════════════════════════════════════════════════════ */

export const correcoes = [
  {
    problema: 'Fundo cinza em vez de preto',
    pedido: 'fundo preto puro #000000, sem gradiente',
  },
  {
    problema: 'Cores fora da paleta',
    pedido: 'remova todo tom quente, só azul e branco',
  },
  {
    problema: 'Objeto encostando na borda',
    pedido: 'afaste o objeto das bordas, mais espaço vazio em volta',
  },
  {
    problema: 'Apareceu texto na imagem',
    pedido: 'remova toda e qualquer letra ou número da imagem',
  },
  {
    problema: 'Ficou chapado, sem profundidade',
    pedido: 'mais profundidade de campo, fundo desfocado',
  },
  {
    problema: 'Saiu de outro mundo visual',
    pedido:
      'mantenha a mesma linguagem visual, paleta e iluminação da imagem anterior',
  },
] as const;

/* ═══════════════════════════════════════════════════════════════════
   TEXTOS E METADADOS DA PÁGINA
   ═══════════════════════════════════════════════════════════════════ */

export const promptsCopy = {
  eyebrow: 'Arquivo interno',
  headlineLead: 'Prompts das',
  headlineAccent: 'artes.',
  description:
    'Os comandos que geram as cenas 3D dos carrosséis. Copie, cole no gerador de imagem e salve o arquivo com o nome indicado.',
  destino: 'social/arte/',
  nota: 'Página de trabalho, não indexada. Nenhum link do site aponta para cá.',
} as const;

/** Metadados da rota — consumidos pelo `useDocumentHead`. */
export const promptsMeta = {
  path: '/prompts',
  title: 'Prompts das artes — NEW WRLD',
  description:
    'Arquivo interno dos prompts que geram as cenas 3D dos carrosséis da NEW WRLD.',
} as const;

/** Total de prompts, para o contador do cabeçalho. */
export const totalPrompts = grupos.reduce(
  (soma, grupo) => soma + grupo.prompts.length,
  0,
);
