-- =============================================================
-- E4: simulação de doação (Pix ou cartão), sem nenhum pagamento real.
-- Cada etapa do fluxo vira uma linha, o que permite medir o funil por MVP.
-- Nenhum dado pessoal ou de pagamento é gravado.
-- =============================================================

create table public.doacoes_simuladas (
  id              bigint generated always as identity primary key,
  mvp             text not null check (mvp in ('A', 'B')),
  necessidade_id  uuid not null references public.necessidades (id) on delete cascade,
  etapa           text not null check (etapa in ('inicio', 'metodo', 'concluida')),
  metodo          text not null default '' check (metodo in ('', 'pix', 'cartao')),
  valor           numeric(12, 2) not null default 0 check (valor >= 0 and valor <= 100000),
  criado_em       timestamptz not null default now()
);

create index doacoes_simuladas_mvp_idx on public.doacoes_simuladas (mvp, etapa);

alter table public.doacoes_simuladas enable row level security;

-- Qualquer visitante registra a simulação; a leitura é feita só pelo resumo agregado.
create policy "doacoes simuladas: registro publico" on public.doacoes_simuladas
  for insert to anon, authenticated with check (true);
