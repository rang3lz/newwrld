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
--    4. opcionalmente, os seis prompts que já estavam publicados.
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
--  6. OPCIONAL — OS SEIS PROMPTS QUE JÁ ESTAVAM PUBLICADOS
-- ════════════════════════════════════════════════════════════════════
--
--  Rode este bloco se quiser que o acervo inicial passe a viver no
--  banco (e possa ser editado pelo painel). São os mesmos textos de
--  `src/data/labSeed.ts`, com os mesmos códigos.
--
--  Se NÃO rodar, nada se perde: a biblioteca continua servindo essa
--  lista a partir do código, como reserva.
--
--  Rodar duas vezes não duplica: o código é único e o conflito é
--  ignorado.

insert into public.lab_prompts
  (codigo, titulo, descricao, categoria, ferramenta, texto, instrucoes, status, criado_em)
values
  ('NW001',
   'Papel e critério',
   'Diga quem a IA é e qual é o critério de sucesso, em vez de só pedir a tarefa.',
   'Técnicas de prompt', 'ChatGPT',
   'Você é do financeiro de uma agência. Escreva um e-mail de cobrança de fatura vencida há 5 dias, pra um cliente antigo. Firme, sem ameaça, até 120 palavras, terminando com uma forma fácil de pagar hoje.',
   'Troque o que está entre colchetes pelo seu caso. Mantenha o critério de tamanho e o fecho pedido: é o que impede a resposta genérica.',
   'publicado', '2026-12-07T12:00:00Z'),

  ('NW002',
   'Mostre um exemplo',
   'Dois exemplos do tom que você quer valem mais do que três parágrafos descrevendo esse tom.',
   'Técnicas de prompt', 'ChatGPT',
   E'Estes 2 títulos são o tom que eu quero:\n1. [cole um]\n2. [cole outro]\n\nEscreva mais 8 no mesmo tom e no mesmo tamanho.',
   'Cole dois textos SEUS no lugar dos colchetes — de preferência os que você já aprovou alguma vez. O modelo copia o padrão que enxerga, não o que você descreve.',
   'publicado', '2026-12-07T12:00:00Z'),

  ('NW003',
   'Contexto que só você tem',
   'Quatro linhas antes de pedir qualquer coisa: para quem é, o que já falhou, a restrição e o veto.',
   'Técnicas de prompt', 'ChatGPT',
   E'Pra quem é: [idade, cidade, o que a pessoa já sabe]\nO que já tentei e não funcionou: [...]\nRestrição real: [prazo, orçamento, tamanho, canal]\nO que não pode aparecer: [...]',
   'Cole este bloco acima do seu pedido. A linha que mais muda a resposta costuma ser a segunda — o que já tentou e não funcionou.',
   'publicado', '2026-12-07T12:00:00Z'),

  ('NW004',
   'Peça o formato',
   'Diga a forma da resposta — tabela, número de linhas, colunas — em vez de aceitar o texto corrido.',
   'Técnicas de prompt', 'ChatGPT',
   'Monte uma tabela de 10 linhas com as colunas: tema, formato, gancho de uma linha, chamada final. Sem introdução e sem conclusão.',
   'Ajuste as colunas ao seu caso. O "sem introdução e sem conclusão" é o que corta os dois parágrafos de enrolação que vêm por padrão.',
   'publicado', '2026-12-07T12:00:00Z'),

  ('NW005',
   'Mande ele perguntar antes',
   'Cole no fim de qualquer pedido. Sozinha, esta linha conserta um prompt ruim.',
   'Técnicas de prompt', 'ChatGPT',
   'Antes de escrever, me faça as 3 perguntas que mais mudariam a sua resposta. Espere eu responder.',
   'Funciona em cima de qualquer pedido, inclusive os mal escritos. Responda as três perguntas antes de deixar a IA escrever.',
   'publicado', '2026-12-07T12:00:00Z'),

  ('NW006',
   'O molde das cinco técnicas juntas',
   'A estrutura completa num bloco só: papel, tarefa, contexto, formato e as perguntas que faltam.',
   'Técnicas de prompt', 'ChatGPT',
   E'PAPEL: você é [quem]\nTAREFA: [o que, com número]\nCONTEXTO: [pra quem, o que já tentei, a restrição]\nFORMATO: [tabela, lista, tamanho]\nANTES DE COMEÇAR: me faça as 3 perguntas que faltam',
   'Este é o esqueleto para qualquer pedido sério. Preencha os colchetes de cima para baixo e não pule a última linha.',
   'publicado', '2026-12-07T12:00:00Z')

on conflict (codigo) do nothing;

-- Adianta o contador para que o próximo cadastro seja NW007 e não
-- esbarre nos códigos acima. `max` lê o que existe de fato, então
-- isto continua correto mesmo que o bloco anterior não tenha rodado.
select setval(
  'lab_prompt_codigo_seq',
  greatest(
    (select coalesce(max(substring(codigo from 3)::int), 0) from public.lab_prompts),
    1
  )
);
