-- =============================================================
-- E10: galeria de fotos (Supabase Storage + tabela de legendas).
-- Arquivos ficam em galeria/<id da entidade>/<arquivo>.
-- =============================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('galeria', 'galeria', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

-- Só o dono da entidade envia ou apaga arquivos na pasta dela. A leitura é pública (bucket público).
create policy "galeria: dono le a propria pasta" on storage.objects
  for select to authenticated
  using (bucket_id = 'galeria' and (storage.foldername(name))[1] in (select id::text from public.entidades where dono_id = auth.uid()));

create policy "galeria: dono envia" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'galeria' and (storage.foldername(name))[1] in (select id::text from public.entidades where dono_id = auth.uid()));

create policy "galeria: dono apaga" on storage.objects
  for delete to authenticated
  using (bucket_id = 'galeria' and (storage.foldername(name))[1] in (select id::text from public.entidades where dono_id = auth.uid()));

create table public.fotos (
  id           uuid primary key default gen_random_uuid(),
  entidade_id  uuid not null references public.entidades (id) on delete cascade,
  caminho      text not null unique check (caminho like entidade_id::text || '/%'),
  legenda      text not null default '' check (char_length(legenda) <= 200),
  criado_em    timestamptz not null default now()
);

create index fotos_entidade_idx on public.fotos (entidade_id, criado_em desc);

alter table public.fotos enable row level security;

create policy "foto: leitura" on public.fotos
  for select using (
    exists (select 1 from public.entidades e where e.id = entidade_id and e.status = 'aprovada')
    or public.eh_dono(entidade_id) or public.eh_admin()
  );

create policy "foto: gestao pelo dono" on public.fotos
  for all using (public.eh_dono(entidade_id)) with check (public.eh_dono(entidade_id));
