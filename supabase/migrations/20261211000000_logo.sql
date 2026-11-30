-- =============================================================
-- E11: logo da ONG. O arquivo fica no bucket "logos" (pasta = id da entidade)
-- ou, nos dados de exemplo, em /logos/<slug>.png dentro de cada MVP.
-- =============================================================

alter table public.entidades
  add column logo_url text not null default '' check (logo_url = '' or logo_url ~ '^(https?://|/)');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('logos', 'logos', true, 1048576, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "logos: dono le a propria pasta" on storage.objects
  for select to authenticated
  using (bucket_id = 'logos' and (storage.foldername(name))[1] in (select id::text from public.entidades where dono_id = auth.uid()));

create policy "logos: dono envia" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'logos' and (storage.foldername(name))[1] in (select id::text from public.entidades where dono_id = auth.uid()));

create policy "logos: dono apaga" on storage.objects
  for delete to authenticated
  using (bucket_id = 'logos' and (storage.foldername(name))[1] in (select id::text from public.entidades where dono_id = auth.uid()));
