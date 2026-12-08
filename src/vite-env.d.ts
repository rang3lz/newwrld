/// <reference types="vite/client" />

/**
 * Variáveis de ambiente lidas no navegador.
 *
 * Só o que começa com `VITE_` é embutido no pacote publicado — é o
 * próprio Vite que recusa expor o resto. Ambas são opcionais: sem
 * elas o NEW WRLD LAB funciona em modo de reserva, servindo os
 * prompts de `data/labSeed.ts`. Ver `lib/lab/supabase.ts`.
 */
interface ImportMetaEnv {
  /** Endereço do projeto Supabase. Ex.: https://xxxx.supabase.co */
  readonly VITE_SUPABASE_URL?: string;
  /** Chave pública (anon) do projeto. Nunca a `service_role`. */
  readonly VITE_SUPABASE_ANON_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
