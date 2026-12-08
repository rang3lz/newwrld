import { promptsIniciais } from '@/data/labSeed';
import {
  COLUNAS,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
  TABELA,
  supabaseConfigurado,
} from '@/lib/lab/config';
import { daLinha, ordenar, type Linha } from '@/lib/lab/mapeamento';
import type { PromptLab } from '@/lib/lab/tipos';

/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — LEITURA PÚBLICA
 * ══════════════════════════════════════════════════════════════════
 *
 *  Por que `fetch` em vez do SDK do Supabase: o visitante só precisa
 *  de UMA consulta — os prompts publicados —, e isso é um GET à API
 *  REST do banco. O SDK traz autenticação, tempo real e Storage, que
 *  só o painel usa; carregá-lo em toda visita custaria 64 kB
 *  comprimidos antes de a biblioteca aparecer na tela.
 *
 *  A LEITURA SEMPRE RESPONDE ALGUMA COISA. Banco não configurado,
 *  fora do ar, lento ou recusando o pedido: valem os prompts de
 *  `data/labSeed.ts`. Uma biblioteca em branco por indisponibilidade
 *  de banco seria pior do que uma biblioteca com o acervo anterior.
 *
 *  Nada aqui depende de a RLS estar certa para ser seguro, mas tudo
 *  aqui depende dela para estar completo: é o banco que decide que
 *  rascunho não sai. O filtro por status abaixo é conveniência,
 *  não barreira.
 * ══════════════════════════════════════════════════════════════════
 */

/** Quanto se espera pelo banco antes de servir a reserva. */
const LIMITE_MS = 8000;

export async function listarPublicados(): Promise<PromptLab[]> {
  if (!supabaseConfigurado) return ordenar(reserva());

  const alvo =
    `${SUPABASE_URL}/rest/v1/${TABELA}` +
    `?select=${encodeURIComponent(COLUNAS)}&status=eq.publicado`;

  const linhas = await buscar(alvo);
  if (!linhas) return ordenar(reserva());

  /* Banco configurado e vazio é um estado legítimo — ninguém
     publicou ainda —, e a biblioteca deve mostrar a mensagem de
     "em breve", não o acervo antigo. */
  return ordenar(linhas.map(daLinha));
}

/* Não existe aqui um "buscar um prompt pelo código": a página de um
   prompt lê da mesma lista, já em memória (ver `contexto.tsx`).
   Abrir /prompts/nw001 direto carrega o acervo uma vez — que é o
   mesmo que o cabeçalho precisa para montar as categorias — e
   navegar entre prompts depois disso não fala mais com o banco. */

/* ═══════════════════════════════════════════════════════════════════
   O pedido
   ═══════════════════════════════════════════════════════════════════ */

/** Devolve as linhas, ou `null` quando o pedido não deu certo. */
async function buscar(endereco: string): Promise<Linha[] | null> {
  /* Um banco que demora meio minuto para responder é, do ponto de
     vista de quem está na tela, um banco fora do ar. */
  const corte = AbortSignal.timeout(LIMITE_MS);

  try {
    const resposta = await fetch(endereco, {
      signal: corte,
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Accept: 'application/json',
      },
    });

    if (!resposta.ok) {
      console.error('[LAB] o banco recusou a leitura:', resposta.status);
      return null;
    }

    return (await resposta.json()) as Linha[];
  } catch (erro) {
    console.error('[LAB] falha ao ler os prompts:', erro);
    return null;
  }
}

/** A lista de reserva, já filtrada pelo que está publicado. */
function reserva(): PromptLab[] {
  return promptsIniciais.filter((p) => p.status === 'publicado');
}
