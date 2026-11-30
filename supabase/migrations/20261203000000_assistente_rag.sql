-- =============================================================
-- Assistente com RAG (Retrieval-Augmented Generation)
-- 1) Os textos das entidades viram vetores (embeddings) e ficam em documentos_rag.
-- 2) A pergunta do visitante também vira vetor; buscar_documentos() acha os textos mais parecidos.
-- 3) O MVP envia esses textos + a pergunta para o Gemini, que responde só com base neles.
-- =============================================================

create extension if not exists vector with schema extensions;

create table public.documentos_rag (
  id             uuid primary key default gen_random_uuid(),
  entidade_id    uuid not null references public.entidades (id) on delete cascade,
  origem         text not null check (origem in ('entidade', 'necessidade', 'prestacao')),
  conteudo       text not null,
  embedding      extensions.vector(768) not null,
  atualizado_em  timestamptz not null default now()
);

create index documentos_rag_entidade_idx on public.documentos_rag (entidade_id);
create index documentos_rag_embedding_idx on public.documentos_rag using hnsw (embedding extensions.vector_cosine_ops);

alter table public.documentos_rag enable row level security;

create policy "rag: leitura publica das aprovadas" on public.documentos_rag
  for select using (
    exists (select 1 from public.entidades e where e.id = entidade_id and e.status = 'aprovada')
    or public.eh_dono(entidade_id) or public.eh_admin()
  );

create policy "rag: dono ou admin gravam" on public.documentos_rag
  for insert with check (public.eh_dono(entidade_id) or public.eh_admin());

create policy "rag: dono ou admin apagam" on public.documentos_rag
  for delete using (public.eh_dono(entidade_id) or public.eh_admin());

-- Busca semântica: os trechos mais próximos da pergunta (similaridade de cosseno).
create or replace function public.buscar_documentos(consulta extensions.vector(768), limite int default 6)
returns table (conteudo text, entidade_nome text, entidade_slug text, similaridade double precision)
language sql
stable
set search_path = public, extensions
as $$
  select d.conteudo, e.nome, e.slug, 1 - (d.embedding <=> consulta) as similaridade
  from documentos_rag d
  join entidades e on e.id = d.entidade_id
  where e.status = 'aprovada'
  order by d.embedding <=> consulta
  limit least(greatest(limite, 1), 10);
$$;

-- Registro das perguntas (sem dados pessoais), para avaliar o uso do assistente no TCC.
create table public.perguntas_assistente (
  id          bigint generated always as identity primary key,
  mvp         text not null check (mvp in ('A', 'B')),
  pergunta    text not null check (char_length(pergunta) <= 500),
  qtd_fontes  int not null default 0,
  duracao_ms  int not null default 0,
  sucesso     boolean not null default true,
  criado_em   timestamptz not null default now()
);

alter table public.perguntas_assistente enable row level security;

create policy "perguntas: registro publico" on public.perguntas_assistente
  for insert to anon, authenticated with check (true);

-- Resumo do monitoramento agora inclui o assistente.
create or replace function public.resumo_monitoramento()
returns json
language sql
stable
security definer
set search_path = public
as $$
  select json_build_object(
    'geradoEm', now(),
    'visitas', (
      select coalesce(json_agg(v), '[]'::json) from (
        select mvp, count(*) as total, count(distinct pagina) as paginas
        from eventos_uso where tipo = 'pagina' group by mvp order by mvp
      ) v
    ),
    'visitasPorDia', (
      select coalesce(json_agg(d), '[]'::json) from (
        select mvp, to_char(date_trunc('day', criado_em), 'YYYY-MM-DD') as dia, count(*) as total
        from eventos_uso
        where tipo = 'pagina' and criado_em > now() - interval '30 days'
        group by mvp, dia order by dia, mvp
      ) d
    ),
    'webVitals', (
      select coalesce(json_agg(w), '[]'::json) from (
        select mvp, metrica, count(*) as amostras,
               round((percentile_cont(0.75) within group (order by valor))::numeric, 3) as p75
        from eventos_uso where tipo = 'web_vital' and valor is not null
        group by mvp, metrica order by metrica, mvp
      ) w
    ),
    'assistente', (
      select coalesce(json_agg(a), '[]'::json) from (
        select mvp, count(*) as perguntas,
               round(avg(duracao_ms)) as duracao_media_ms,
               round(100.0 * avg(case when sucesso then 1 else 0 end), 1) as taxa_sucesso,
               round(avg(qtd_fontes), 1) as fontes_media
        from perguntas_assistente group by mvp order by mvp
      ) a
    ),
    'banco', json_build_object(
      'entidadesAprovadas', (select count(*) from entidades where status = 'aprovada'),
      'necessidades', (select count(*) from necessidades),
      'prestacoes', (select count(*) from prestacoes_contas),
      'documentosRag', (select count(*) from documentos_rag)
    )
  );
$$;

grant execute on function public.resumo_monitoramento() to anon, authenticated;
grant execute on function public.buscar_documentos(extensions.vector, int) to anon, authenticated;
