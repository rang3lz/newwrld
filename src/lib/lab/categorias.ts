import type { Categoria, PromptLab } from '@/lib/lab/tipos';

/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — AS CATEGORIAS SÃO DERIVADAS, NUNCA DECLARADAS
 * ══════════════════════════════════════════════════════════════════
 *
 *  Não há lista de categorias em lugar nenhum do código. Cada prompt
 *  carrega o rótulo que o cadastro escreveu, e as abas da biblioteca
 *  são o conjunto desses rótulos. Consequências, todas desejadas:
 *
 *    · cadastrar um prompt numa categoria nova CRIA a aba;
 *    · despublicar o último prompt de uma categoria APAGA a aba;
 *    · nunca existe aba vazia, porque a aba é o próprio grupo.
 *
 *  Nada disso exige mexer no código ou publicar de novo na Vercel.
 * ══════════════════════════════════════════════════════════════════
 */

/**
 * Forma normalizada de um rótulo, usada só para COMPARAR.
 *
 * "Criação de Imagens", "criação de imagens" e " Criacao  de Imagens "
 * viram a mesma chave, então não geram três abas. Caixa, espaços
 * repetidos e acentos saem da comparação; o rótulo exibido continua
 * sendo o que a pessoa digitou.
 */
export function chaveCategoria(rotulo: string): string {
  return rotulo
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/** Chave virada em endereço: 'criacao de imagens' → 'criacao-de-imagens'. */
export function slugCategoria(rotulo: string): string {
  return chaveCategoria(rotulo)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * As abas, a partir dos prompts publicados.
 *
 * A ordem acompanha a da lista recebida (mais novo primeiro), de modo
 * que a categoria do último prompt cadastrado aparece primeiro — é a
 * que o seguidor acabou de ver no Instagram.
 *
 * Quando a mesma categoria aparece com grafias diferentes, vale a
 * PRIMEIRA encontrada: um prompt novo escrito "Criação de imagens"
 * renomeia a aba que antes dizia "criação de imagens", em vez de
 * abrir uma segunda.
 */
export function derivarCategorias(prompts: PromptLab[]): Categoria[] {
  const mapa = new Map<string, Categoria>();

  for (const prompt of prompts) {
    const rotulo = prompt.categoria.trim().replace(/\s+/g, ' ');
    if (!rotulo) continue; // prompt sem categoria não inventa aba

    const chave = chaveCategoria(rotulo);
    const existente = mapa.get(chave);

    if (existente) existente.total += 1;
    else mapa.set(chave, { chave, rotulo, total: 1 });
  }

  return [...mapa.values()];
}

/** `true` quando o prompt pertence à categoria indicada. */
export function daCategoria(prompt: PromptLab, chave: string): boolean {
  return chaveCategoria(prompt.categoria) === chave;
}
