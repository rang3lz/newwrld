import { BALDE, COLUNAS, TABELA } from '@/lib/lab/config';
import { daLinha, ordenar, paraLinha, type Linha } from '@/lib/lab/mapeamento';
import { supabase } from '@/lib/lab/supabase';
import type { PromptLab, RascunhoPrompt, StatusPrompt } from '@/lib/lab/tipos';

/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — ESCRITA (PAINEL ADMINISTRATIVO)
 * ══════════════════════════════════════════════════════════════════
 *
 *  Só o painel importa este módulo, e por isso o SDK do Supabase
 *  fica no pedaço de código de /prompts/admin: o visitante da
 *  biblioteca nunca o baixa. A leitura pública mora em `leitura.ts`.
 *
 *  Escrita NÃO tem reserva: sem banco, cadastrar é impossível e a
 *  função diz isso em voz alta, para o painel exibir a instrução de
 *  configuração em vez de fingir que gravou.
 *
 *  Quem de fato autoriza cada operação é a política de linha (RLS)
 *  do banco, não este arquivo. Ver `supabase/schema.sql`.
 * ══════════════════════════════════════════════════════════════════
 */

/** Erro de escrita com mensagem já pronta para a tela do painel. */
export class ErroLab extends Error {}

const SEM_BANCO =
  'O banco de dados ainda não foi configurado. Defina VITE_SUPABASE_URL e ' +
  'VITE_SUPABASE_ANON_KEY nas variáveis de ambiente do projeto na Vercel.';

/** O cliente, ou um erro legível, para cada função começar pronta. */
function cliente() {
  const db = supabase();
  if (!db) throw new ErroLab(SEM_BANCO);
  return db;
}

/**
 * Converte o que o Supabase devolveu para `Linha`.
 *
 * Sem os tipos gerados por `supabase gen types`, o cliente não sabe
 * o formato da tabela e infere a lista de colunas como texto solto.
 * A conversão fica confinada a estas duas funções.
 */
const comoLinhas = (dados: unknown) => dados as Linha[];
const comoLinha = (dados: unknown) => dados as Linha;

/* ═══════════════════════════════════════════════════════════════════
   LEITURA DO PAINEL — inclui rascunho, exige sessão
   ═══════════════════════════════════════════════════════════════════ */

export async function listarTodos(): Promise<PromptLab[]> {
  const { data, error } = await cliente().from(TABELA).select(COLUNAS);
  if (error) throw new ErroLab(error.message);
  return ordenar(comoLinhas(data).map(daLinha));
}

/* ═══════════════════════════════════════════════════════════════════
   ESCRITA
   ═══════════════════════════════════════════════════════════════════ */

/**
 * Cria um prompt. O código é atribuído pelo banco, por sequência:
 * não é passado daqui e não se repete depois de uma exclusão.
 */
export async function criar(rascunho: RascunhoPrompt): Promise<PromptLab> {
  const { data, error } = await cliente()
    .from(TABELA)
    .insert(paraLinha(rascunho))
    .select(COLUNAS)
    .single();

  if (error) throw new ErroLab(error.message);
  return daLinha(comoLinha(data));
}

export async function atualizar(
  id: string,
  rascunho: RascunhoPrompt,
): Promise<PromptLab> {
  const { data, error } = await cliente()
    .from(TABELA)
    .update(paraLinha(rascunho))
    .eq('id', id)
    .select(COLUNAS)
    .single();

  if (error) throw new ErroLab(error.message);
  return daLinha(comoLinha(data));
}

export async function excluir(id: string): Promise<void> {
  const { error } = await cliente().from(TABELA).delete().eq('id', id);
  if (error) throw new ErroLab(error.message);
}

/**
 * Copia um prompt existente como rascunho novo.
 *
 * A cópia recebe CÓDIGO PRÓPRIO — o código é permanente e pertence a
 * um conteúdo só, então duplicar não duplica o código. Nasce como
 * rascunho para não entrar na biblioteca pública por engano, e o
 * título ganha o sufixo "(cópia)" para não haver dois iguais na
 * lista do painel.
 */
export async function duplicar(prompt: PromptLab): Promise<PromptLab> {
  return criar({
    titulo: `${prompt.titulo} (cópia)`,
    descricao: prompt.descricao,
    categoria: prompt.categoria,
    ferramenta: prompt.ferramenta,
    capa: prompt.capa,
    imagens: [...prompt.imagens],
    texto: prompt.texto,
    resultado: prompt.resultado,
    instrucoes: prompt.instrucoes,
    instagram: prompt.instagram,
    status: 'rascunho',
  });
}

/** Publicar / despublicar sem abrir o formulário inteiro. */
export async function definirStatus(
  id: string,
  status: StatusPrompt,
): Promise<void> {
  const { error } = await cliente().from(TABELA).update({ status }).eq('id', id);
  if (error) throw new ErroLab(error.message);
}

/* ═══════════════════════════════════════════════════════════════════
   IMAGENS
   ═══════════════════════════════════════════════════════════════════ */

const TIPOS_ACEITOS = ['image/webp', 'image/jpeg', 'image/png', 'image/avif'];
const TAMANHO_MAXIMO = 5 * 1024 * 1024; // 5 MB

/**
 * Envia uma imagem ao balde público e devolve a URL definitiva.
 *
 * O nome do arquivo é reescrito: o original pode trazer acento,
 * espaço e caracteres que o Storage rejeita, e dois envios com o
 * mesmo nome sobrescreveriam a capa de outro prompt.
 */
export async function enviarImagem(arquivo: File): Promise<string> {
  const db = cliente();

  if (!TIPOS_ACEITOS.includes(arquivo.type)) {
    throw new ErroLab('Formato não aceito. Use WebP, JPEG, PNG ou AVIF.');
  }
  if (arquivo.size > TAMANHO_MAXIMO) {
    throw new ErroLab('A imagem passa de 5 MB. Comprima antes de enviar.');
  }

  const extensao = arquivo.name.split('.').pop()?.toLowerCase() ?? 'webp';
  const caminho = `prompts/${crypto.randomUUID()}.${extensao}`;

  const { error } = await db.storage.from(BALDE).upload(caminho, arquivo, {
    cacheControl: '31536000',
    upsert: false,
  });
  if (error) throw new ErroLab(error.message);

  return db.storage.from(BALDE).getPublicUrl(caminho).data.publicUrl;
}
