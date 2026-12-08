import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabaseConfigurado } from '@/lib/lab/config';
import { supabase } from '@/lib/lab/supabase';

/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — SESSÃO DO ADMINISTRADOR
 * ══════════════════════════════════════════════════════════════════
 *
 *  Autenticação por e-mail e senha do Supabase. A sessão fica no
 *  navegador e se renova sozinha; sair encerra de verdade, no
 *  servidor, não só apagando o registro local.
 *
 *  ⚠️  Estar logado NÃO é o que protege os dados. Quem decide o que
 *      cada pedido pode fazer é a política de linha (RLS) do banco,
 *      em `supabase/schema.sql`. Esta camada só decide o que a TELA
 *      mostra — e é por isso que ela pode viver no front-end sem
 *      risco: burlá-la daria acesso a um formulário que o banco
 *      recusaria de qualquer jeito.
 * ══════════════════════════════════════════════════════════════════
 */

export type EstadoSessao = {
  /** `null` = deslogado. `undefined` = ainda verificando. */
  sessao: Session | null | undefined;
  /** E-mail de quem está logado, para o cabeçalho do painel. */
  email: string;
};

export function useSessao(): EstadoSessao {
  const [sessao, setSessao] = useState<Session | null | undefined>(
    /* Sem banco configurado não há o que verificar: já nasce
       deslogado, e o painel exibe as instruções de configuração. */
    supabaseConfigurado ? undefined : null,
  );

  useEffect(() => {
    const db = supabase();
    if (!db) return;

    let vivo = true;

    db.auth.getSession().then(({ data }) => {
      if (vivo) setSessao(data.session);
    });

    /* Cobre o login, o logout e a renovação do token — inclusive
       quando acontecem em outra aba do mesmo navegador. */
    const { data: assinatura } = db.auth.onAuthStateChange((_evento, nova) => {
      if (vivo) setSessao(nova);
    });

    return () => {
      vivo = false;
      assinatura.subscription.unsubscribe();
    };
  }, []);

  return { sessao, email: sessao?.user.email ?? '' };
}

/** Encerra a sessão no servidor e no navegador. */
export async function sair(): Promise<void> {
  await supabase()?.auth.signOut();
}

/** Entra com e-mail e senha. Devolve a mensagem de erro, ou ''. */
export async function entrar(email: string, senha: string): Promise<string> {
  const db = supabase();
  if (!db) return 'Banco de dados não configurado.';

  const { error } = await db.auth.signInWithPassword({
    email: email.trim(),
    password: senha,
  });

  if (!error) return '';

  /* A mensagem da API vem em inglês e é genérica de propósito (não
     revela se o e-mail existe). Traduzimos mantendo essa discrição. */
  return error.message.toLowerCase().includes('invalid')
    ? 'E-mail ou senha incorretos.'
    : error.message;
}
