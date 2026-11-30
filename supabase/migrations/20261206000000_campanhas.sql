-- =============================================================
-- E6: campanhas com prazo (meta em dinheiro e data de término).
-- =============================================================

create table public.campanhas (
  id           uuid primary key default gen_random_uuid(),
  entidade_id  uuid not null references public.entidades (id) on delete cascade,
  titulo       text not null check (char_length(titulo) between 3 and 120),
  descricao    text not null default '' check (char_length(descricao) <= 1000),
  meta         numeric(12, 2) not null check (meta > 0),
  arrecadado   numeric(12, 2) not null default 0 check (arrecadado >= 0),
  termina_em   date not null,
  criado_em    timestamptz not null default now()
);

create index campanhas_entidade_idx on public.campanhas (entidade_id, termina_em);

alter table public.campanhas enable row level security;

create policy "campanha: leitura" on public.campanhas
  for select using (
    exists (select 1 from public.entidades e where e.id = entidade_id and e.status = 'aprovada')
    or public.eh_dono(entidade_id) or public.eh_admin()
  );

create policy "campanha: gestao pelo dono" on public.campanhas
  for all using (public.eh_dono(entidade_id)) with check (public.eh_dono(entidade_id));
