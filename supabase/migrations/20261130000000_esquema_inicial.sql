-- =============================================================
-- Esquema da plataforma de ONGs (compartilhado pelos MVPs A e B)
-- Os dois MVPs usam exatamente o mesmo banco: só o front-end muda.
-- =============================================================

-- -------------------------------------------------------------
-- Tabelas
-- -------------------------------------------------------------

-- Perfil de cada usuário autenticado (1:1 com auth.users)
create table public.perfis (
  id         uuid primary key references auth.users (id) on delete cascade,
  nome       text not null default '',
  papel      text not null default 'entidade' check (papel in ('admin', 'entidade')),
  criado_em  timestamptz not null default now()
);

-- Entidade (ONG). Cada usuário com papel "entidade" gerencia uma entidade.
create table public.entidades (
  id             uuid primary key default gen_random_uuid(),
  dono_id        uuid not null unique references public.perfis (id) on delete cascade,
  slug           text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 60),
  nome           text not null check (char_length(nome) between 3 and 120),
  causa          text not null,
  descricao      text not null default '',
  historia       text not null default '',
  cidade         text not null default '',
  uf             text not null default '' check (uf = '' or uf ~ '^[A-Z]{2}$'),
  email_contato  text not null default '',
  telefone       text not null default '',
  status         text not null default 'pendente' check (status in ('pendente', 'aprovada', 'rejeitada')),
  criado_em      timestamptz not null default now()
);

-- Necessidade divulgada pela entidade (dinheiro ou item)
create table public.necessidades (
  id           uuid primary key default gen_random_uuid(),
  entidade_id  uuid not null references public.entidades (id) on delete cascade,
  tipo         text not null check (tipo in ('dinheiro', 'item')),
  titulo       text not null check (char_length(titulo) between 3 and 120),
  descricao    text not null default '',
  meta         numeric(12, 2) not null check (meta > 0),
  arrecadado   numeric(12, 2) not null default 0 check (arrecadado >= 0),
  unidade      text not null default '',
  status       text not null default 'aberta' check (status in ('aberta', 'concluida')),
  criado_em    timestamptz not null default now()
);

-- Prestação de contas: como os recursos recebidos foram usados (transparência)
create table public.prestacoes_contas (
  id           uuid primary key default gen_random_uuid(),
  entidade_id  uuid not null references public.entidades (id) on delete cascade,
  data         date not null,
  descricao    text not null check (char_length(descricao) between 3 and 200),
  categoria    text not null,
  valor        numeric(12, 2) not null check (valor > 0),
  criado_em    timestamptz not null default now()
);

create index necessidades_entidade_idx on public.necessidades (entidade_id);
create index prestacoes_entidade_idx   on public.prestacoes_contas (entidade_id);
create index entidades_status_idx      on public.entidades (status);

-- -------------------------------------------------------------
-- Funções auxiliares
-- -------------------------------------------------------------

-- Indica se o usuário atual é administrador
create or replace function public.eh_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.perfis where id = auth.uid() and papel = 'admin');
$$;

-- Indica se o usuário atual é dono da entidade informada
create or replace function public.eh_dono(p_entidade_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.entidades where id = p_entidade_id and dono_id = auth.uid());
$$;

-- Cria o perfil automaticamente quando um usuário se cadastra
create or replace function public.criar_perfil_novo_usuario()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfis (id, nome)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'nome', ''));
  return new;
end;
$$;

create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.criar_perfil_novo_usuario();

-- Somente o administrador pode alterar o status de uma entidade
create or replace function public.proteger_status_entidade()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status is distinct from old.status and not public.eh_admin()
     and coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'Apenas administradores podem alterar o status da entidade.';
  end if;
  return new;
end;
$$;

create trigger proteger_status
  before update on public.entidades
  for each row execute function public.proteger_status_entidade();

-- -------------------------------------------------------------
-- Segurança (Row Level Security)
-- -------------------------------------------------------------
alter table public.perfis            enable row level security;
alter table public.entidades         enable row level security;
alter table public.necessidades      enable row level security;
alter table public.prestacoes_contas enable row level security;

-- Perfis: cada um vê o próprio; o admin vê todos
create policy "perfil: leitura" on public.perfis
  for select using (id = auth.uid() or public.eh_admin());

-- Entidades
create policy "entidade: leitura publica das aprovadas" on public.entidades
  for select using (status = 'aprovada' or dono_id = auth.uid() or public.eh_admin());

create policy "entidade: cadastro pelo dono" on public.entidades
  for insert with check (dono_id = auth.uid() and status = 'pendente');

create policy "entidade: edicao pelo dono ou admin" on public.entidades
  for update using (dono_id = auth.uid() or public.eh_admin());

-- Necessidades
create policy "necessidade: leitura" on public.necessidades
  for select using (
    exists (select 1 from public.entidades e where e.id = entidade_id and e.status = 'aprovada')
    or public.eh_dono(entidade_id) or public.eh_admin()
  );

create policy "necessidade: gestao pelo dono" on public.necessidades
  for all using (public.eh_dono(entidade_id)) with check (public.eh_dono(entidade_id));

-- Prestação de contas
create policy "prestacao: leitura" on public.prestacoes_contas
  for select using (
    exists (select 1 from public.entidades e where e.id = entidade_id and e.status = 'aprovada')
    or public.eh_dono(entidade_id) or public.eh_admin()
  );

create policy "prestacao: gestao pelo dono" on public.prestacoes_contas
  for all using (public.eh_dono(entidade_id)) with check (public.eh_dono(entidade_id));
