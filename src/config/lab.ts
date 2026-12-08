import { site } from '@/config/site';

/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — TEXTOS E NAVEGAÇÃO
 * ══════════════════════════════════════════════════════════════════
 *
 *  Único arquivo a editar para mudar o que a biblioteca DIZ. O que
 *  ela MOSTRA (os prompts) vem do painel administrativo, nunca daqui.
 *
 *  O LAB é uma área irmã do site institucional, não uma seção dele:
 *  tem cabeçalho, menu e rodapé próprios, e a única passagem entre os
 *  dois é o botão "Site oficial". Por isso esta configuração não
 *  reaproveita `navigation` de `config/site.ts`.
 * ══════════════════════════════════════════════════════════════════
 */

/** Endereço-raiz da área. Trocar aqui move a biblioteca inteira. */
export const LAB_BASE = '/prompts';

export const labMeta = {
  title: `NEW WRLD LAB — Biblioteca de prompts de inteligência artificial`,
  description:
    'Prompts prontos e estratégicos da NEW WRLD para criar conteúdos, ' +
    'imagens, sites e vídeos com inteligência artificial. Copie, adapte e use.',
  path: LAB_BASE,
} as const;

/** Âncoras do menu. São seções da própria biblioteca, não páginas. */
export const ancoras = {
  biblioteca: 'biblioteca',
  sobre: 'sobre',
} as const;

export const labCopy = {
  /** Nome composto: a marca, e a área dentro dela. */
  marca: site.name,
  area: 'LAB',

  /* ── Seção inicial ──────────────────────────────────────────── */
  eyebrow: 'Biblioteca de inteligência artificial',
  tituloLead: 'Grandes ideias começam com',
  tituloAccent: 'bons prompts.',
  subtitulo: 'Explore, copie e transforme suas ideias com inteligência artificial.',
  buscaPlaceholder: 'Busque por tema ou código, ex.: NW001',
  buscaRotulo: 'Buscar prompt por tema ou código',

  /* ── Biblioteca ─────────────────────────────────────────────── */
  bibliotecaTitulo: 'Explore a biblioteca',
  bibliotecaDescricao:
    'Prompts prontos e estratégicos para transformar ideias em novas possibilidades.',

  /** A aba que existe sempre; as outras nascem dos prompts. */
  abaTodos: 'Todos',

  /**
   * Biblioteca sem nenhum prompt publicado. Não é erro: é o estado
   * de quem ainda vai publicar o primeiro.
   */
  vazio:
    'Novas possibilidades estão chegando. Em breve, nossa biblioteca receberá novos prompts.',

  /** Busca ou filtro sem resultado — diferente de biblioteca vazia. */
  semResultado: 'Nenhum prompt encontrado para esta busca.',
  semResultadoAcao: 'Limpar busca e filtros',

  /* ── Ações ──────────────────────────────────────────────────── */
  verPrompt: 'Ver prompt',
  copiarPrompt: 'Copiar prompt',
  copiado: 'Prompt copiado com sucesso!',
  copiaFalhou: 'Não foi possível copiar. Selecione o texto e copie à mão.',
  compartilhar: 'Compartilhar',
  linkCopiado: 'Link copiado!',

  /* ── Sobre ──────────────────────────────────────────────────── */
  sobreTitulo: 'Sobre o NEW WRLD LAB',
  sobreTexto:
    'O LAB é o acervo aberto da NEW WRLD: os comandos que a gente usa e ' +
    'ensina nos carrosséis, publicados aqui na íntegra, sem cadastro e sem ' +
    'pedir nada em troca. Cada prompt tem um código — NW001, NW002 — que ' +
    'aparece na legenda do post correspondente no Instagram, para você ' +
    'encontrar aqui o comando que acabou de ver por lá.',

  /* ── Rodapé ─────────────────────────────────────────────────── */
  rodapeAssinatura: site.slogan,
  rodapeDireitos: `© ${new Date().getFullYear()} ${site.name}. Todos os direitos reservados.`,
} as const;

/** Menu do cabeçalho. `Categorias` é montado em tempo real. */
export const labNav = [
  { id: 'explorar', label: 'Explorar prompts', ancora: ancoras.biblioteca },
  { id: 'sobre', label: 'Sobre', ancora: ancoras.sobre },
] as const;

/** Botão à direita do menu — a ponte para o site institucional. */
export const botaoSiteOficial = {
  label: 'Site oficial',
  href: site.url || '/',
} as const;

/** Caminho da página de um prompt. */
export function caminhoPrompt(codigo: string): string {
  return `${LAB_BASE}/${codigo.toLowerCase()}`;
}
