/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — O FORMATO DE UM PROMPT
 * ══════════════════════════════════════════════════════════════════
 *
 *  Um só formato serve às três pontas: o que o painel administrativo
 *  grava, o que o Supabase guarda e o que a biblioteca pública lê.
 *  Nenhum campo é opcional — o que não foi preenchido chega como
 *  string vazia (ou lista vazia), e é a interface que decide o que
 *  fazer com o vazio: na dúvida, OMITIR, nunca inventar.
 * ══════════════════════════════════════════════════════════════════
 */

/** Rascunho só aparece no painel; publicado entra na biblioteca. */
export type StatusPrompt = 'rascunho' | 'publicado';

export type PromptLab = {
  /** Chave interna. No Supabase é o uuid da linha. */
  id: string;
  /**
   * Código público e permanente — NW001, NW002…
   *
   * É o que vai na legenda do carrossel e o que forma o endereço da
   * página (/prompts/nw001). Gerado pelo banco e NUNCA reaproveitado:
   * se o NW004 for excluído, o próximo criado é o NW00(n+1), não o 4.
   */
  codigo: string;
  titulo: string;
  /** Uma linha, a que aparece no card. */
  descricao: string;
  /** Rótulo livre. É daqui que nascem as abas da biblioteca. */
  categoria: string;
  /** Ferramenta recomendada (ChatGPT, Midjourney…). Vazio = não exibe. */
  ferramenta: string;
  /** URL da imagem de capa. Vazio = o card desenha a capa de marca. */
  capa: string;
  /** URLs das imagens de resultado. Vazio = a galeria não é exibida. */
  imagens: string[];
  /** O comando completo, copiado exatamente como está. */
  texto: string;
  /** O que a pessoa deve esperar de volta. Vazio = não exibe. */
  resultado: string;
  /** Como usar. Vazio = não exibe. */
  instrucoes: string;
  /** URL da publicação correspondente no Instagram. Vazio = não exibe. */
  instagram: string;
  status: StatusPrompt;
  /** ISO 8601. Ordena a biblioteca, do mais novo para o mais antigo. */
  criadoEm: string;
};

/**
 * Uma aba da biblioteca.
 *
 * Não existe lista fixa de categorias: elas são DERIVADAS dos prompts
 * publicados, uma por rótulo distinto. Categoria sem prompt publicado
 * deixa de existir sozinha — ver `derivarCategorias`.
 */
export type Categoria = {
  /** Forma normalizada, usada para comparar e para o endereço. */
  chave: string;
  /** Como o rótulo é exibido, com a grafia que o cadastro usou. */
  rotulo: string;
  /** Quantos prompts publicados ela tem. */
  total: number;
};

/** Os campos que o painel administrativo edita. */
export type RascunhoPrompt = Omit<PromptLab, 'id' | 'codigo' | 'criadoEm'>;

/** Um prompt recém-criado, antes de o banco atribuir id e código. */
export const rascunhoVazio: RascunhoPrompt = {
  titulo: '',
  descricao: '',
  categoria: '',
  ferramenta: '',
  capa: '',
  imagens: [],
  texto: '',
  resultado: '',
  instrucoes: '',
  instagram: '',
  status: 'rascunho',
};
