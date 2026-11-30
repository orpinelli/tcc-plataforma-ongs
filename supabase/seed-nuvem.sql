-- Dados de exemplo para o Supabase na NUVEM (rode no SQL Editor).
-- Mesmo conteúdo de scripts/seed.mjs. Senha de todas as contas: Tcc@2026
-- Depois rode: npm run rag:indexar (precisa de GEMINI_API_KEY e SUPABASE_SERVICE_ROLE_KEY no .env).

delete from auth.users where email like '%@exemplo.org';

with dados(email, nome) as (values
  ('admin@exemplo.org', 'Administração da Plataforma'),
  ('lar.esperanca@exemplo.org', 'Marta Oliveira'),
  ('semear@exemplo.org', 'Carlos Mendes'),
  ('patas.unidas@exemplo.org', 'Juliana Prado'),
  ('cozinha.vilanova@exemplo.org', 'Roberto Lima')
), u as (
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
  select '00000000-0000-0000-0000-000000000000', gen_random_uuid(), 'authenticated', 'authenticated', d.email, extensions.crypt('Tcc@2026', extensions.gen_salt('bf')), now(),
         '{"provider":"email","providers":["email"]}', jsonb_build_object('nome', d.nome), now(), now(), '', '', '', ''
  from dados d
  returning id, email
)
insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
select gen_random_uuid(), u.id, u.id::text, jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true), 'email', now(), now(), now() from u;

update public.perfis set papel = 'admin' where id = (select id from auth.users where email = 'admin@exemplo.org');

insert into public.entidades (dono_id, slug, nome, causa, descricao, historia, cidade, uf, email_contato, telefone, status)
select id, 'lar-esperanca', 'Lar Esperança', 'Idosos', 'Casa de acolhimento para idosos em situação de vulnerabilidade.', 'Fundado em 1998 por um grupo de voluntários, o Lar Esperança acolhe hoje 42 idosos, oferecendo moradia, alimentação, cuidados de saúde e atividades de convivência.', 'Piracicaba', 'SP', 'contato@laresperanca.org.br', '(19) 3422-1000', 'aprovada' from auth.users where email = 'lar.esperanca@exemplo.org';
insert into public.necessidades (entidade_id, tipo, titulo, descricao, meta, arrecadado, unidade, status)
select id, 'dinheiro', 'Reforma da cozinha', 'Troca do fogão industrial e da instalação de gás.', 15000, 9200, '', 'aberta' from public.entidades where slug = 'lar-esperanca';
insert into public.necessidades (entidade_id, tipo, titulo, descricao, meta, arrecadado, unidade, status)
select id, 'item', 'Fraldas geriátricas', 'Tamanhos G e EG.', 300, 120, 'pacotes', 'aberta' from public.entidades where slug = 'lar-esperanca';
insert into public.necessidades (entidade_id, tipo, titulo, descricao, meta, arrecadado, unidade, status)
select id, 'item', 'Leite integral', '', 200, 200, 'litros', 'concluida' from public.entidades where slug = 'lar-esperanca';
insert into public.prestacoes_contas (entidade_id, data, descricao, categoria, valor)
select id, '2026-09-15', 'Compra de medicamentos de uso contínuo', 'Saúde', 2350.4 from public.entidades where slug = 'lar-esperanca';
insert into public.prestacoes_contas (entidade_id, data, descricao, categoria, valor)
select id, '2026-10-02', 'Conta de energia elétrica', 'Manutenção', 980 from public.entidades where slug = 'lar-esperanca';
insert into public.prestacoes_contas (entidade_id, data, descricao, categoria, valor)
select id, '2026-10-20', 'Compra de alimentos (hortifrúti)', 'Alimentação', 1640.75 from public.entidades where slug = 'lar-esperanca';

insert into public.entidades (dono_id, slug, nome, causa, descricao, historia, cidade, uf, email_contato, telefone, status)
select id, 'instituto-semear', 'Instituto Semear', 'Educação', 'Reforço escolar e atividades culturais para crianças de 6 a 14 anos.', 'O Instituto Semear nasceu em 2012 na periferia de Campinas. Atende 180 crianças no contraturno escolar com reforço de português e matemática, música e esportes.', 'Campinas', 'SP', 'ola@institutosemear.org.br', '(19) 3255-2000', 'aprovada' from auth.users where email = 'semear@exemplo.org';
insert into public.necessidades (entidade_id, tipo, titulo, descricao, meta, arrecadado, unidade, status)
select id, 'item', 'Kits de material escolar', 'Caderno, lápis, borracha e mochila.', 150, 60, 'kits', 'aberta' from public.entidades where slug = 'instituto-semear';
insert into public.necessidades (entidade_id, tipo, titulo, descricao, meta, arrecadado, unidade, status)
select id, 'dinheiro', 'Bolsas para educadores', 'Ajuda de custo para 3 educadores no semestre.', 6000, 1500, '', 'aberta' from public.entidades where slug = 'instituto-semear';
insert into public.prestacoes_contas (entidade_id, data, descricao, categoria, valor)
select id, '2026-08-10', 'Compra de livros paradidáticos', 'Educação', 1200 from public.entidades where slug = 'instituto-semear';
insert into public.prestacoes_contas (entidade_id, data, descricao, categoria, valor)
select id, '2026-09-25', 'Lanches das atividades de sábado', 'Alimentação', 860.3 from public.entidades where slug = 'instituto-semear';

insert into public.entidades (dono_id, slug, nome, causa, descricao, historia, cidade, uf, email_contato, telefone, status)
select id, 'patas-unidas', 'Patas Unidas', 'Proteção animal', 'Resgate, tratamento e adoção responsável de cães e gatos.', 'Desde 2016, a Patas Unidas já encaminhou mais de 1.300 animais para adoção. Mantém um abrigo com 90 animais e realiza mutirões de castração.', 'Ribeirão Preto', 'SP', 'adote@patasunidas.org.br', '(16) 3610-3000', 'aprovada' from auth.users where email = 'patas.unidas@exemplo.org';
insert into public.necessidades (entidade_id, tipo, titulo, descricao, meta, arrecadado, unidade, status)
select id, 'item', 'Ração para cães adultos', '', 500, 310, 'kg', 'aberta' from public.entidades where slug = 'patas-unidas';
insert into public.necessidades (entidade_id, tipo, titulo, descricao, meta, arrecadado, unidade, status)
select id, 'dinheiro', 'Mutirão de castração', 'Castração de 80 animais em parceria com clínica.', 8000, 7800, '', 'aberta' from public.entidades where slug = 'patas-unidas';
insert into public.prestacoes_contas (entidade_id, data, descricao, categoria, valor)
select id, '2026-10-05', 'Vacinas V10 e antirrábica', 'Saúde', 1875 from public.entidades where slug = 'patas-unidas';
insert into public.prestacoes_contas (entidade_id, data, descricao, categoria, valor)
select id, '2026-11-01', 'Aluguel do abrigo', 'Manutenção', 2200 from public.entidades where slug = 'patas-unidas';

insert into public.entidades (dono_id, slug, nome, causa, descricao, historia, cidade, uf, email_contato, telefone, status)
select id, 'cozinha-solidaria-vila-nova', 'Cozinha Solidária Vila Nova', 'Combate à fome', 'Preparo e distribuição de refeições para famílias da comunidade.', 'Iniciativa comunitária criada em 2021, que distribui cerca de 300 marmitas por semana.', 'São Paulo', 'SP', 'cozinhavilanova@exemplo.org', '(11) 4000-4000', 'pendente' from auth.users where email = 'cozinha.vilanova@exemplo.org';
-- Dados de exemplo da versão 2 (endereço, mapa, campanhas e novidades).
update public.entidades e set endereco = d.endereco, latitude = d.lat, longitude = d.lng, ano_fundacao = d.ano
from (values
  ('lar-esperanca', 'Rua Governador Pedro de Toledo, 1200 - Centro', -22.7253, -47.6492, 1998),
  ('instituto-semear', 'Av. Francisco Glicério, 900 - Centro', -22.9056, -47.0608, 2010),
  ('patas-unidas', 'Rua Álvares Cabral, 450 - Centro', -21.1775, -47.8103, 2015),
  ('cozinha-solidaria-vila-nova', 'Rua Vergueiro, 3000 - Vila Mariana', -23.5880, -46.6340, 2021)
) as d(slug, endereco, lat, lng, ano)
where e.slug = d.slug;

insert into public.campanhas (entidade_id, titulo, descricao, meta, arrecadado, termina_em)
select e.id, c.titulo, c.descricao, c.meta, c.arrecadado, current_date + c.dias
from public.entidades e
join (values
  ('Natal sem solidão', 'Ceia e presentes para os 42 moradores.', 6000, 2150, 24),
  ('Inverno aquecido', 'Cobertores e aquecedores para os quartos.', 3000, 3000, -30)
) as c(titulo, descricao, meta, arrecadado, dias) on true
where e.slug = 'lar-esperanca'
  and not exists (select 1 from public.campanhas x where x.entidade_id = e.id and x.titulo = c.titulo);

insert into public.novidades (entidade_id, titulo, texto, criado_em)
select e.id, n.titulo, n.texto, now() - make_interval(days => n.dias)
from public.entidades e
join (values
  ('lar-esperanca', 'Meta do leite atingida', 'Recebemos os 200 litros de leite. Obrigado a todos que ajudaram!', 3),
  ('lar-esperanca', 'Começou a reforma da cozinha', 'O fogão industrial já foi trocado. Agora falta a instalação de gás.', 10),
  ('instituto-semear', 'Novo turno de reforço', 'Abrimos uma turma no período da tarde para mais 20 crianças.', 5)
) as n(slug, titulo, texto, dias) on n.slug = e.slug
where not exists (select 1 from public.novidades x where x.entidade_id = e.id and x.titulo = n.titulo);
