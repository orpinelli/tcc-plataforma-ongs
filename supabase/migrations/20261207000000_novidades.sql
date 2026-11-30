-- =============================================================
-- E7: mural de novidades publicadas pelas ONGs.
-- =============================================================

create table public.novidades (
  id           uuid primary key default gen_random_uuid(),
  entidade_id  uuid not null references public.entidades (id) on delete cascade,
  titulo       text not null check (char_length(titulo) between 3 and 120),
  texto        text not null check (char_length(texto) between 3 and 2000),
  criado_em    timestamptz not null default now()
);

create index novidades_criado_idx on public.novidades (criado_em desc);
create index novidades_entidade_idx on public.novidades (entidade_id);

alter table public.novidades enable row level security;

create policy "novidade: leitura" on public.novidades
  for select using (
    exists (select 1 from public.entidades e where e.id = entidade_id and e.status = 'aprovada')
    or public.eh_dono(entidade_id) or public.eh_admin()
  );

create policy "novidade: gestao pelo dono" on public.novidades
  for all using (public.eh_dono(entidade_id)) with check (public.eh_dono(entidade_id));
