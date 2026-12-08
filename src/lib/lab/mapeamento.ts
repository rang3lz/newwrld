import type { PromptLab, RascunhoPrompt } from '@/lib/lab/tipos';

/**
 * ══════════════════════════════════════════════════════════════════
 *  Tradução entre a linha do banco e o objeto da aplicação
 * ══════════════════════════════════════════════════════════════════
 *
 *  Usada pelos dois caminhos — a leitura pública, por `fetch`, e a
 *  escrita do painel, pelo SDK —, para que nenhum deles invente um
 *  formato próprio.
 *
 *  O contrato de verdade está em `supabase/schema.sql`: mexeu numa
 *  coluna lá, ajuste `Linha` aqui.
 * ══════════════════════════════════════════════════════════════════
 */
export type Linha = {
  id: string;
  codigo: string;
  titulo: string;
  descricao: string | null;
  categoria: string | null;
  ferramenta: string | null;
  capa: string | null;
  imagens: string[] | null;
  texto: string;
  resultado: string | null;
  instrucoes: string | null;
  instagram: string | null;
  status: string;
  criado_em: string;
};

export function daLinha(linha: Linha): PromptLab {
  return {
    id: linha.id,
    codigo: linha.codigo,
    titulo: linha.titulo,
    descricao: linha.descricao ?? '',
    categoria: linha.categoria ?? '',
    ferramenta: linha.ferramenta ?? '',
    capa: linha.capa ?? '',
    imagens: linha.imagens ?? [],
    texto: linha.texto,
    resultado: linha.resultado ?? '',
    instrucoes: linha.instrucoes ?? '',
    instagram: linha.instagram ?? '',
    status: linha.status === 'publicado' ? 'publicado' : 'rascunho',
    criadoEm: linha.criado_em,
  };
}

/** O caminho inverso: só os campos que o painel edita. */
export function paraLinha(rascunho: RascunhoPrompt) {
  return {
    titulo: rascunho.titulo.trim(),
    descricao: rascunho.descricao.trim(),
    /* Espaços repetidos viram um só já na gravação: é metade do que
       impede a mesma categoria de virar duas abas. */
    categoria: rascunho.categoria.trim().replace(/\s+/g, ' '),
    ferramenta: rascunho.ferramenta.trim(),
    capa: rascunho.capa.trim(),
    imagens: rascunho.imagens.filter(Boolean),
    /* O texto do comando NÃO é aparado nem normalizado: quebras de
       linha e espaços fazem parte do prompt. */
    texto: rascunho.texto,
    resultado: rascunho.resultado.trim(),
    instrucoes: rascunho.instrucoes.trim(),
    instagram: rascunho.instagram.trim(),
    status: rascunho.status,
  };
}

/**
 * Ordem da biblioteca: o mais recente primeiro.
 *
 * O desempate pelo código é o que mantém legível uma leva publicada
 * de uma vez — os seis prompts do mesmo carrossel têm o mesmo
 * instante e aparecem NW001, NW002, NW003… na ordem em que foram
 * ensinados, e não embaralhados.
 */
export function ordenar(prompts: PromptLab[]): PromptLab[] {
  return [...prompts].sort((a, b) => {
    const tempo = b.criadoEm.localeCompare(a.criadoEm);
    return tempo !== 0 ? tempo : a.codigo.localeCompare(b.codigo);
  });
}
