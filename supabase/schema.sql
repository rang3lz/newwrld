-- ════════════════════════════════════════════════════════════════════
--  NEW WRLD LAB — ESTRUTURA DO BANCO
-- ════════════════════════════════════════════════════════════════════
--
--  Rode este arquivo inteiro UMA VEZ, no SQL Editor do projeto
--  Supabase (https://supabase.com → seu projeto → SQL Editor → New
--  query → colar → Run). Ele é idempotente: rodar de novo não apaga
--  nada e não duplica nada.
--
--  O QUE ELE CRIA
--    1. a tabela lab_prompts, com o código automático NW001, NW002…
--    2. as políticas de segurança (RLS) que separam visitante de
--       administrador;
--    3. o balde de imagens `lab`, público para leitura;
--    4. opcionalmente, o prompt que já estava publicado.
--
--  DEPOIS DE RODAR
--    · Authentication → Users → Add user: crie o e-mail e a senha
--      que vão entrar em /prompts/admin. Desligue "Auto Confirm
--      User" apenas se você for confirmar pelo e-mail.
--    · Settings → API: copie "Project URL" e a chave "anon public".
--      Elas viram VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY nas
--      variáveis de ambiente do projeto na Vercel.
--    · NUNCA publique a chave `service_role` no front-end.
-- ════════════════════════════════════════════════════════════════════


-- ────────────────────────────────────────────────────────────────────
--  1. O CONTADOR DOS CÓDIGOS
-- ────────────────────────────────────────────────────────────────────
--  Uma sequência, e não "o maior código + 1": sequência não volta
--  atrás quando uma linha é excluída, que é exatamente a regra pedida
--  — código não se reaproveita depois de apagar um conteúdo.

create sequence if not exists lab_prompt_codigo_seq start with 1;


-- ────────────────────────────────────────────────────────────────────
--  2. A TABELA
-- ────────────────────────────────────────────────────────────────────

create table if not exists public.lab_prompts (
  id            uuid primary key default gen_random_uuid(),

  -- NW + três dígitos. O padrão roda na inserção, então o código
  -- nunca vem do navegador e não pode ser forjado nem repetido.
  codigo        text not null unique
                default 'NW' || lpad(nextval('lab_prompt_codigo_seq')::text, 3, '0'),

  titulo        text not null,
  descricao     text not null default '',
  categoria     text not null default '',
  ferramenta    text not null default '',
  capa          text not null default '',
  imagens       text[] not null default '{}',
  texto         text not null,
  resultado     text not null default '',
  instrucoes    text not null default '',
  instagram     text not null default '',

  status        text not null default 'rascunho'
                check (status in ('rascunho', 'publicado')),

  criado_em     timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

-- A biblioteca pública lê sempre pelo status; a página de um prompt,
-- pelo código. Dois índices pequenos que cobrem as duas consultas.
create index if not exists lab_prompts_status_idx
  on public.lab_prompts (status, criado_em desc);

create index if not exists lab_prompts_categoria_idx
  on public.lab_prompts (categoria)
  where status = 'publicado';


-- ────────────────────────────────────────────────────────────────────
--  3. CARIMBO DE ATUALIZAÇÃO
-- ────────────────────────────────────────────────────────────────────

create or replace function public.lab_tocar_atualizado_em()
returns trigger
language plpgsql
as $$
begin
  new.atualizado_em := now();
  -- O código é permanente: nem o painel nem um pedido direto à API
  -- conseguem trocá-lo depois de criado.
  new.codigo := old.codigo;
  return new;
end;
$$;

drop trigger if exists lab_prompts_atualizado_em on public.lab_prompts;
create trigger lab_prompts_atualizado_em
  before update on public.lab_prompts
  for each row execute function public.lab_tocar_atualizado_em();


-- ────────────────────────────────────────────────────────────────────
--  4. SEGURANÇA DE LINHA (RLS)
-- ────────────────────────────────────────────────────────────────────
--  É AQUI que o acervo fica protegido — não no JavaScript da página.
--  A chave anon é pública por natureza; o que ela pode fazer é o que
--  estas quatro políticas permitirem.
--
--    visitante (anon)         lê só o que está publicado
--    autenticado (admin)      lê tudo e escreve tudo
--
--  Qualquer pessoa logada no projeto é administradora. Como os
--  usuários são criados à mão no painel do Supabase e o cadastro
--  aberto fica desligado, isso é o bastante: não existe caminho para
--  um estranho obter sessão.

alter table public.lab_prompts enable row level security;

drop policy if exists "prompts publicados são públicos" on public.lab_prompts;
create policy "prompts publicados são públicos"
  on public.lab_prompts
  for select
  using (status = 'publicado');

drop policy if exists "administrador lê tudo" on public.lab_prompts;
create policy "administrador lê tudo"
  on public.lab_prompts
  for select
  to authenticated
  using (true);

drop policy if exists "administrador cria" on public.lab_prompts;
create policy "administrador cria"
  on public.lab_prompts
  for insert
  to authenticated
  with check (true);

drop policy if exists "administrador edita" on public.lab_prompts;
create policy "administrador edita"
  on public.lab_prompts
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "administrador exclui" on public.lab_prompts;
create policy "administrador exclui"
  on public.lab_prompts
  for delete
  to authenticated
  using (true);


-- ────────────────────────────────────────────────────────────────────
--  5. O BALDE DAS IMAGENS
-- ────────────────────────────────────────────────────────────────────
--  Público para LER (a capa precisa abrir para qualquer visitante) e
--  restrito para ESCREVER.

insert into storage.buckets (id, name, public)
values ('lab', 'lab', true)
on conflict (id) do update set public = true;

drop policy if exists "imagens do lab são públicas" on storage.objects;
create policy "imagens do lab são públicas"
  on storage.objects
  for select
  using (bucket_id = 'lab');

drop policy if exists "administrador envia imagem" on storage.objects;
create policy "administrador envia imagem"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'lab');

drop policy if exists "administrador troca imagem" on storage.objects;
create policy "administrador troca imagem"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'lab');

drop policy if exists "administrador apaga imagem" on storage.objects;
create policy "administrador apaga imagem"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'lab');


-- ════════════════════════════════════════════════════════════════════
--  6. OPCIONAL — O PROMPT QUE JÁ ESTAVA PUBLICADO
-- ════════════════════════════════════════════════════════════════════
--
--  Rode este bloco se quiser que o acervo inicial passe a viver no
--  banco (e possa ser editado pelo painel). É o mesmo texto de
--  `src/data/labSeed.ts`, com o mesmo código.
--
--  Se NÃO rodar, nada se perde: a biblioteca continua servindo essa
--  lista a partir do código, como reserva.
--
--  A capa aponta para um arquivo servido pelo próprio site
--  (`public/lab/…`), e não pelo Storage do Supabase: é o cartaz do
--  carrossel de origem, que nasceu com o projeto e não é trocado
--  pelo painel. Capa enviada pelo painel grava uma URL do balde
--  `lab`, e as duas formas convivem.
--
--  Rodar duas vezes não duplica: o código é único e o conflito é
--  ignorado.

insert into public.lab_prompts
  (codigo, titulo, descricao, categoria, ferramenta, capa, texto, instrucoes, status, criado_em)
values
  ('NW001',
   'O pedido completo, num bloco só',
   'As cinco técnicas do carrossel reunidas: papel, contexto, exemplo, formato e as perguntas que faltam. Copie inteiro e envie de uma vez.',
   'Técnicas de prompt', 'ChatGPT, Claude ou Gemini',
   '/lab/nw001-carrossel-chatgpt-errado.webp',
   E'PAPEL\nVocê é [quem: cargo, área, há quanto tempo faz isso].\n\nTAREFA\n[o que você quer, com número: 10 títulos, 1 e-mail, uma tabela de 5 linhas]\n\nCRITÉRIO DE SUCESSO\n[o que faz essa resposta prestar: tamanho, tom, o que ela precisa conseguir]\n\nCONTEXTO\nPra quem é: [idade, cidade, o que a pessoa já sabe]\nO que já tentei e não funcionou: [...]\nRestrição real: [prazo, orçamento, tamanho, canal]\nO que não pode aparecer: [...]\n\nO TOM QUE EU QUERO\n1. [cole um texto seu]\n2. [cole outro]\n\nFORMATO DA RESPOSTA\n[tabela com as colunas X, Y e Z / lista de 10 itens / e-mail de até 120 palavras]\nSem introdução e sem conclusão.\n\nANTES DE COMEÇAR\nMe faça as 3 perguntas que mais mudariam a sua resposta e espere eu responder.',
   E'Copie o bloco inteiro e cole de uma vez só no chat — ele não é para ser enviado em partes.\n\nPreencha os colchetes de cima para baixo, com as suas palavras. Linha que não se aplica ao seu caso pode ser apagada; as duas que mais mudam a resposta são o que você já tentou e não funcionou, e os exemplos do tom que você quer — cole textos SEUS ali, de preferência os que você já aprovou alguma vez.\n\nNão apague a última linha. É ela que faz a IA perguntar antes de escrever, e sozinha ela conserta um pedido mal feito. Responda as três perguntas e só então deixe a resposta vir.',
   'publicado', '2026-12-07T12:00:00Z')

on conflict (codigo) do nothing;

-- Adianta o contador para que o próximo cadastro seja NW002 e não
-- esbarre no código acima. `max` lê o que existe de fato, então
-- isto continua correto mesmo que o bloco anterior não tenha rodado.
select setval(
  'lab_prompt_codigo_seq',
  greatest(
    (select coalesce(max(substring(codigo from 3)::int), 0) from public.lab_prompts),
    1
  )
);
