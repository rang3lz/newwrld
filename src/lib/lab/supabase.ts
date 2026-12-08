import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
  supabaseConfigurado,
} from '@/lib/lab/config';

/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — O CLIENTE DO SUPABASE
 * ══════════════════════════════════════════════════════════════════
 *
 *  Usado apenas pelo painel administrativo: login, escrita e envio
 *  de imagem. A biblioteca pública fala com o banco por `fetch`
 *  (ver `leitura.ts`), para não carregar este SDK em toda visita.
 *
 *  O endereço e a chave vêm de `config.ts`, que não importa nada —
 *  é o que permite aos dois caminhos compartilharem a configuração
 *  sem compartilhar o peso.
 * ══════════════════════════════════════════════════════════════════
 */

let instancia: SupabaseClient | null = null;

/**
 * O cliente, criado na primeira chamada.
 *
 * Devolve `null` quando as chaves não existem, para que cada função
 * decida o que fazer em vez de estourar na importação do módulo — o
 * que derrubaria a página inteira.
 */
export function supabase(): SupabaseClient | null {
  if (!supabaseConfigurado) return null;
  if (!instancia) {
    instancia = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        /* A sessão do administrador sobrevive ao fechar a aba e se
           renova sozinha — ninguém quer refazer login a cada post. */
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }
  return instancia;
}
