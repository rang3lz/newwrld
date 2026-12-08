/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — ENDEREÇO E CHAVE DO BANCO
 * ══════════════════════════════════════════════════════════════════
 *
 *  Módulo deliberadamente SEM dependências: ele é importado tanto
 *  pelo caminho público, que fala com o banco por `fetch`, quanto
 *  pelo painel, que usa o SDK. Se o SDK fosse importado aqui, ele
 *  entraria no pacote de todo visitante — 64 kB comprimidos para
 *  fazer uma leitura que cabe numa requisição HTTP simples.
 *
 *  AS DUAS CHAVES
 *  ──────────────
 *  VITE_SUPABASE_URL        endereço do projeto
 *  VITE_SUPABASE_ANON_KEY   chave PÚBLICA (anon)
 *
 *  A chave anon é publicada no JavaScript, e isso é o previsto: ela
 *  não dá poder nenhum por si só — só permite fazer pedidos que a
 *  política de linha (RLS) já autorizaria para um visitante anônimo
 *  (ler prompt publicado) ou para quem fez login (escrever).
 *
 *  ⛔ A `service_role` NUNCA entra aqui. Ela ignora a RLS e vale como
 *     a senha do banco inteiro.
 * ══════════════════════════════════════════════════════════════════
 */

export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? '')
  .trim()
  .replace(/\/$/, '');

export const SUPABASE_ANON_KEY = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''
).trim();

/** `false` liga o modo de reserva, com os prompts locais. */
export const supabaseConfigurado = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/** Nome da tabela e do balde de imagens — repetidos no schema.sql. */
export const TABELA = 'lab_prompts';
export const BALDE = 'lab';

/** As colunas lidas. Mesma lista nos dois caminhos de leitura. */
export const COLUNAS = [
  'id',
  'codigo',
  'titulo',
  'descricao',
  'categoria',
  'ferramenta',
  'capa',
  'imagens',
  'texto',
  'resultado',
  'instrucoes',
  'instagram',
  'status',
  'criado_em',
].join(',');
