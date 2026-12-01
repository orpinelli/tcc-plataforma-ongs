-- =============================================================
-- Testes de carga disparados pelo painel do TCC (usuários simulados).
-- Guarda só o resumo agregado de cada teste.
-- =============================================================

create table public.testes_carga (
  id         bigint generated always as identity primary key,
  criado_em  timestamptz not null default now(),
  usuarios   int not null check (usuarios between 1 and 100),
  duracao_s  int not null check (duracao_s between 5 and 30),
  resultado  jsonb not null
);

alter table public.testes_carga enable row level security;

create policy "testes de carga: leitura publica" on public.testes_carga for select using (true);
create policy "testes de carga: registro pelo painel" on public.testes_carga
  for insert to anon, authenticated with check (usuarios between 1 and 100 and duracao_s between 5 and 30);
