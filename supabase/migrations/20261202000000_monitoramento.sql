-- =============================================================
-- Monitoramento de uso dos MVPs (visitas e Web Vitals).
-- Os dados alimentam o site painel-tcc. Não faz parte das funcionalidades comparadas.
-- =============================================================

create table public.eventos_uso (
  id         bigint generated always as identity primary key,
  mvp        text not null check (mvp in ('A', 'B')),
  tipo       text not null check (tipo in ('pagina', 'web_vital')),
  pagina     text not null default '' check (char_length(pagina) <= 200),
  metrica    text not null default '' check (char_length(metrica) <= 20),
  valor      double precision,
  criado_em  timestamptz not null default now()
);

create index eventos_uso_mvp_tipo_idx on public.eventos_uso (mvp, tipo, criado_em);

alter table public.eventos_uso enable row level security;

-- Qualquer visitante pode registrar eventos; ninguém lê a tabela diretamente.
create policy "eventos: registro publico" on public.eventos_uso
  for insert to anon, authenticated with check (true);

-- Resumo agregado (sem dados individuais), usado pelo painel do TCC.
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
    'banco', json_build_object(
      'entidadesAprovadas', (select count(*) from entidades where status = 'aprovada'),
      'necessidades', (select count(*) from necessidades),
      'prestacoes', (select count(*) from prestacoes_contas)
    )
  );
$$;

grant execute on function public.resumo_monitoramento() to anon, authenticated;
