import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { EditorPrompt } from '@/components/lab/admin/EditorPrompt';
import { Logo } from '@/components/ui/Logo';
import { LAB_BASE, caminhoPrompt } from '@/config/lab';
import { derivarCategorias } from '@/lib/lab/categorias';
import {
  atualizar,
  criar,
  definirStatus,
  duplicar,
  excluir,
  listarTodos,
} from '@/lib/lab/repositorio';
import { entrar, sair, useSessao } from '@/lib/lab/sessao';
import { supabaseConfigurado } from '@/lib/lab/config';
import type { PromptLab, RascunhoPrompt } from '@/lib/lab/tipos';
import { useDocumentHead } from '@/hooks/useDocumentHead';
import { cn } from '@/lib/utils';

/**
 * ══════════════════════════════════════════════════════════════════
 *  /prompts/admin — o painel do NEW WRLD LAB
 * ══════════════════════════════════════════════════════════════════
 *
 *  Daqui se cadastra, edita, duplica, publica, despublica e exclui
 *  prompt — sem tocar no código e sem publicar de novo na Vercel.
 *  Publicou aqui, apareceu na biblioteca no próximo carregamento.
 *
 *  A página inteira é `noindex` e também está barrada no
 *  `robots.txt`. Isso a tira do Google, não a tranca: quem proíbe
 *  escrita é a política de linha do banco, que exige sessão válida.
 *  Sem login, os botões daqui recebem erro do Supabase.
 * ══════════════════════════════════════════════════════════════════
 */
export default function Admin() {
  const { sessao, email } = useSessao();

  useDocumentHead({
    title: 'Painel do LAB — NEW WRLD',
    noindex: true,
    path: `${LAB_BASE}/admin`,
  });

  return (
    <div
      data-surface="dark"
      className="min-h-dvh bg-void px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto w-full max-w-[56rem]">
        <header className="flex flex-wrap items-center gap-4">
          <Link to={LAB_BASE} className="flex items-center gap-2.5">
            <Logo variant="lockup" className="h-7" decorative />
            <span aria-hidden="true" className="h-4 w-px bg-white/20" />
            <span className="font-display text-[0.8125rem] font-semibold tracking-[0.18em] text-electric-300">
              LAB
            </span>
          </Link>

          <span className="text-[0.8125rem] text-slate-500">Painel</span>

          {sessao && (
            <div className="ml-auto flex items-center gap-3">
              <span className="hidden text-[0.8125rem] text-slate-500 sm:inline">
                {email}
              </span>
              <button
                type="button"
                onClick={() => void sair()}
                className="h-9 rounded-full border border-white/12 px-3.5
                           text-[0.8125rem] text-slate-300 transition-colors
                           hover:border-white/25 hover:text-soft"
              >
                Sair
              </button>
            </div>
          )}
        </header>

        <div className="mt-10">
          {!supabaseConfigurado ? (
            <ConfiguracaoPendente />
          ) : sessao === undefined ? (
            <Carregando rotulo="Verificando a sessão" />
          ) : sessao === null ? (
            <Login />
          ) : (
            <Painel />
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ENTRADA
   ═══════════════════════════════════════════════════════════════════ */

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [entrando, setEntrando] = useState(false);

  async function enviar(evento: React.FormEvent) {
    evento.preventDefault();
    setErro('');
    setEntrando(true);
    const mensagem = await entrar(email, senha);
    setEntrando(false);
    if (mensagem) setErro(mensagem);
    /* Sucesso não precisa de ação: `onAuthStateChange` troca a tela. */
  }

  return (
    <form
      onSubmit={enviar}
      className="mx-auto max-w-[24rem] rounded-card border border-white/10
                 bg-white/[0.022] p-6 sm:p-8"
    >
      <h1 className="font-display text-h3 font-bold text-soft">Entrar no painel</h1>
      <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-500">
        Acesso restrito à equipe da NEW WRLD.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="text-[0.8125rem] font-medium text-slate-200"
          >
            E-mail
          </label>
          <input
            id="admin-email"
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.03]
                       px-3.5 py-2.5 text-[0.875rem] text-soft transition-colors
                       focus:border-electric/60 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="admin-senha"
            className="text-[0.8125rem] font-medium text-slate-200"
          >
            Senha
          </label>
          <input
            id="admin-senha"
            type="password"
            required
            autoComplete="current-password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.03]
                       px-3.5 py-2.5 text-[0.875rem] text-soft transition-colors
                       focus:border-electric/60 focus:outline-none"
          />
        </div>
      </div>

      {erro && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-rose-400/40 bg-rose-400/10
                     px-3.5 py-2.5 text-[0.8125rem] text-rose-300"
        >
          {erro}
        </p>
      )}

      <button
        type="submit"
        disabled={entrando}
        className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2
                   rounded-full bg-electric text-[0.875rem] font-medium text-white
                   transition-colors hover:bg-electric-600 disabled:opacity-50"
      >
        {entrando && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
        Entrar
      </button>
    </form>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAINEL
   ═══════════════════════════════════════════════════════════════════ */

type Modo = { tela: 'lista' } | { tela: 'editor'; prompt: PromptLab | null };

function Painel() {
  const [prompts, setPrompts] = useState<PromptLab[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [modo, setModo] = useState<Modo>({ tela: 'lista' });
  const [ocupado, setOcupado] = useState('');
  const [confirmando, setConfirmando] = useState('');

  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      setPrompts(await listarTodos());
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Falha ao carregar.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void recarregar();
  }, [recarregar]);

  /** Rótulos já usados, para o `datalist` do formulário. */
  const categorias = useMemo(
    () => derivarCategorias(prompts).map((c) => c.rotulo),
    [prompts],
  );

  async function salvar(rascunho: RascunhoPrompt) {
    if (modo.tela !== 'editor') return;
    if (modo.prompt) await atualizar(modo.prompt.id, rascunho);
    else await criar(rascunho);
    setModo({ tela: 'lista' });
    await recarregar();
  }

  /** Envolve uma ação de linha: trava o botão e recarrega no fim. */
  async function agir(id: string, acao: () => Promise<unknown>) {
    setOcupado(id);
    setErro('');
    try {
      await acao();
      await recarregar();
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'A ação falhou.');
    } finally {
      setOcupado('');
      setConfirmando('');
    }
  }

  if (modo.tela === 'editor') {
    return (
      <div>
        <button
          type="button"
          onClick={() => setModo({ tela: 'lista' })}
          className="inline-flex items-center gap-2 text-[0.8125rem] text-slate-400
                     transition-colors hover:text-electric-200"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Voltar para a lista
        </button>

        <h1 className="mt-5 font-display text-h3 font-bold text-soft">
          {modo.prompt ? `Editar ${modo.prompt.codigo}` : 'Novo prompt'}
        </h1>

        <div className="mt-7">
          <EditorPrompt
            prompt={modo.prompt}
            categorias={categorias}
            onSalvar={salvar}
            onCancelar={() => setModo({ tela: 'lista' })}
          />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <h1 className="font-display text-h3 font-bold text-soft">Prompts</h1>
          <p className="mt-1 text-[0.8125rem] text-slate-500">
            {prompts.length} no total ·{' '}
            {prompts.filter((p) => p.status === 'publicado').length} publicados
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModo({ tela: 'editor', prompt: null })}
          className="ml-auto inline-flex h-11 items-center gap-2 rounded-full
                     bg-electric px-5 text-[0.875rem] font-medium text-white
                     transition-colors hover:bg-electric-600"
        >
          <Plus aria-hidden="true" className="size-4" />
          Novo prompt
        </button>
      </div>

      {erro && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-rose-400/40 bg-rose-400/10
                     px-4 py-3 text-[0.8125rem] text-rose-300"
        >
          {erro}
        </p>
      )}

      <div className="mt-7">
        {carregando ? (
          <Carregando rotulo="Carregando os prompts" />
        ) : prompts.length === 0 ? (
          <p className="rounded-card border border-white/10 bg-white/[0.022] px-6 py-12 text-center text-[0.875rem] text-slate-400">
            Nenhum prompt cadastrado ainda. Comece pelo botão “Novo prompt”.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {prompts.map((prompt) => (
              <li
                key={prompt.id}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl
                           border border-white/8 bg-white/[0.022] px-4 py-3.5"
              >
                <span className="font-mono text-[0.8125rem] font-semibold text-electric-300">
                  {prompt.codigo}
                </span>

                <div className="min-w-[10rem] flex-1">
                  <p className="truncate text-[0.875rem] font-medium text-soft">
                    {prompt.titulo}
                  </p>
                  <p className="truncate text-[0.75rem] text-slate-500">
                    {prompt.categoria || 'sem categoria'}
                  </p>
                </div>

                <span
                  className={cn(
                    'rounded-full px-2.5 py-1 text-[0.6875rem] font-medium',
                    prompt.status === 'publicado'
                      ? 'bg-electric/15 text-electric-200'
                      : 'bg-white/6 text-slate-400',
                  )}
                >
                  {prompt.status === 'publicado' ? 'Publicado' : 'Rascunho'}
                </span>

                <div className="flex items-center gap-1">
                  {prompt.status === 'publicado' && (
                    <AcaoLink
                      para={caminhoPrompt(prompt.codigo)}
                      titulo="Abrir na biblioteca"
                    />
                  )}

                  <Acao
                    titulo={
                      prompt.status === 'publicado' ? 'Despublicar' : 'Publicar'
                    }
                    ocupado={ocupado === prompt.id}
                    onClick={() =>
                      agir(prompt.id, () =>
                        definirStatus(
                          prompt.id,
                          prompt.status === 'publicado' ? 'rascunho' : 'publicado',
                        ),
                      )
                    }
                  >
                    {prompt.status === 'publicado' ? (
                      <EyeOff aria-hidden="true" className="size-4" />
                    ) : (
                      <Eye aria-hidden="true" className="size-4" />
                    )}
                  </Acao>

                  <Acao
                    titulo="Editar"
                    onClick={() => setModo({ tela: 'editor', prompt })}
                  >
                    <Pencil aria-hidden="true" className="size-4" />
                  </Acao>

                  <Acao
                    titulo="Duplicar"
                    ocupado={ocupado === prompt.id}
                    onClick={() => agir(prompt.id, () => duplicar(prompt))}
                  >
                    <Copy aria-hidden="true" className="size-4" />
                  </Acao>

                  {/* Excluir é irreversível e o código não volta, então
                      pede uma segunda confirmação na própria linha. */}
                  {confirmando === prompt.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => agir(prompt.id, () => excluir(prompt.id))}
                        className="h-8 rounded-full bg-rose-400/15 px-3 text-[0.75rem]
                                   font-medium text-rose-300 hover:bg-rose-400/25"
                      >
                        Excluir mesmo
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmando('')}
                        className="h-8 rounded-full px-2.5 text-[0.75rem] text-slate-400
                                   hover:text-soft"
                      >
                        Não
                      </button>
                    </div>
                  ) : (
                    <Acao
                      titulo="Excluir"
                      perigo
                      onClick={() => setConfirmando(prompt.id)}
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                    </Acao>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Peças pequenas
   ═══════════════════════════════════════════════════════════════════ */

function Acao({
  titulo,
  children,
  onClick,
  ocupado = false,
  perigo = false,
}: {
  titulo: string;
  children: React.ReactNode;
  onClick: () => void;
  ocupado?: boolean;
  perigo?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={ocupado}
      title={titulo}
      aria-label={titulo}
      className={cn(
        'grid size-9 place-items-center rounded-full text-slate-400',
        'transition-colors hover:bg-white/6 disabled:opacity-40',
        perigo ? 'hover:text-rose-300' : 'hover:text-soft',
      )}
    >
      {ocupado ? (
        <Loader2 aria-hidden="true" className="size-4 animate-spin" />
      ) : (
        children
      )}
    </button>
  );
}

function AcaoLink({ para, titulo }: { para: string; titulo: string }) {
  return (
    <Link
      to={para}
      title={titulo}
      aria-label={titulo}
      className="grid size-9 place-items-center rounded-full text-slate-400
                 transition-colors hover:bg-white/6 hover:text-soft"
    >
      <Eye aria-hidden="true" className="size-4" />
    </Link>
  );
}

function Carregando({ rotulo }: { rotulo: string }) {
  return (
    <div className="grid place-items-center py-20">
      <span
        role="status"
        aria-label={rotulo}
        className="size-6 animate-spin rounded-full border-2 border-white/10 border-t-electric-300"
      />
    </div>
  );
}

/**
 * O que aparece antes de o Supabase existir.
 *
 * Não é uma tela de erro: é a lista do que falta, na ordem. A
 * biblioteca pública continua no ar com os prompts de
 * `data/labSeed.ts` enquanto isto não estiver feito.
 */
function ConfiguracaoPendente() {
  return (
    <div className="rounded-card border border-amber-300/30 bg-amber-300/[0.06] p-6 sm:p-8">
      <h1 className="font-display text-h3 font-bold text-soft">
        Falta conectar o banco de dados
      </h1>
      <p className="mt-3 text-[0.875rem] leading-relaxed text-slate-300">
        O painel precisa de um projeto Supabase para guardar os prompts e as
        imagens. Enquanto ele não existir, a biblioteca pública continua no ar com
        os seis prompts que já estavam publicados.
      </p>

      <ol className="mt-6 space-y-3 text-[0.875rem] leading-relaxed text-slate-300">
        <li>
          <strong className="text-soft">1.</strong> Crie um projeto em supabase.com
          e rode o conteúdo de{' '}
          <code className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[0.8125rem]">
            supabase/schema.sql
          </code>{' '}
          no editor de SQL dele.
        </li>
        <li>
          <strong className="text-soft">2.</strong> Em Authentication, crie o
          usuário administrador com e-mail e senha.
        </li>
        <li>
          <strong className="text-soft">3.</strong> Na Vercel, defina as variáveis{' '}
          <code className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[0.8125rem]">
            VITE_SUPABASE_URL
          </code>{' '}
          e{' '}
          <code className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[0.8125rem]">
            VITE_SUPABASE_ANON_KEY
          </code>{' '}
          e publique de novo.
        </li>
      </ol>

      <p className="mt-6 text-[0.8125rem] text-slate-500">
        A chave <code className="font-mono">service_role</code> não entra em nenhuma
        dessas variáveis: ela ignora as regras de segurança e vale como a senha do
        banco inteiro.
      </p>
    </div>
  );
}
