-- =============================================================
-- Painel v2: tempo de carregamento por página, funil de doações
-- e contagem do novo conteúdo. Monitoramento apenas (fora da comparação).
-- =============================================================

alter table public.eventos_uso drop constraint if exists eventos_uso_tipo_check;
alter table public.eventos_uso add constraint eventos_uso_tipo_check check (tipo in ('pagina', 'web_vital', 'carregamento'));

-- Agrupa os endereços em rotas (a página de cada ONG vira "/[ong]").
create or replace function public.rota_da_pagina(p text)
returns text
language sql
immutable
set search_path = public
as $$
  select case
    when p in ('/', '/entidades', '/novidades', '/seguindo', '/entrar', '/cadastrar') then p
    when p like '/painel%' then '/painel'
    when p like '/admin%' then '/admin'
    else '/[ong]'
  end;
$$;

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
    'carregamento', (
      select coalesce(json_agg(c), '[]'::json) from (
        select mvp, rota_da_pagina(pagina) as rota, count(*) as amostras,
               round((percentile_cont(0.5) within group (order by valor))::numeric) as mediana_ms,
               round((percentile_cont(0.75) within group (order by valor))::numeric) as p75_ms
        from eventos_uso where tipo = 'carregamento' and valor is not null
        group by mvp, rota order by rota, mvp
      ) c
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
    'doacoes', (
      select coalesce(json_agg(f), '[]'::json) from (
        select mvp,
               count(*) filter (where etapa = 'inicio') as inicio,
               count(*) filter (where etapa = 'metodo') as metodo,
               count(*) filter (where etapa = 'concluida') as concluida,
               count(*) filter (where etapa = 'concluida' and metodo = 'pix') as pix,
               count(*) filter (where etapa = 'concluida' and metodo = 'cartao') as cartao,
               coalesce(sum(valor) filter (where etapa = 'concluida'), 0) as valor_simulado
        from doacoes_simuladas group by mvp order by mvp
      ) f
    ),
    'banco', json_build_object(
      'entidadesAprovadas', (select count(*) from entidades where status = 'aprovada'),
      'necessidades', (select count(*) from necessidades),
      'prestacoes', (select count(*) from prestacoes_contas),
      'documentosRag', (select count(*) from documentos_rag),
      'campanhas', (select count(*) from campanhas),
      'novidades', (select count(*) from novidades),
      'fotos', (select count(*) from fotos)
    )
  );
$$;

grant execute on function public.resumo_monitoramento() to anon, authenticated;
