-- Clubes de serviço da plataforma Conecta Social (gerado por scripts/gerar-seed-sql.mjs a partir de scripts/dados/clubes.mjs).
-- Dados públicos e verificados; fontes em docs/11-clubes-de-servico.md.
-- Pode ser rodado mais de uma vez: apaga as contas do seed (e, em cascata, as entidades delas) e recria tudo.
-- Senhas aleatórias e desconhecidas: defina com node scripts/definir-senha.mjs <e-mail>.
delete from auth.users where email like '%@conectasocial.test' or email like '%@exemplo.org';

with dados(email, nome) as (values
  ('admin@conectasocial.test', 'Administração da Plataforma'),
  ('rotary.limeira.inovacao@conectasocial.test', 'Responsável – Rotary Club Limeira-Inovação'),
  ('rotaract.araras.uniao@conectasocial.test', 'Responsável – Rotaract Club Araras-União')
), u as (
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
  select '00000000-0000-0000-0000-000000000000', gen_random_uuid(), 'authenticated', 'authenticated', d.email,
         extensions.crypt(encode(extensions.gen_random_bytes(18), 'base64'), extensions.gen_salt('bf')), now(),
         '{"provider":"email","providers":["email"]}', jsonb_build_object('nome', d.nome), now(), now(), '', '', '', ''
  from dados d
  returning id, email
)
insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
select gen_random_uuid(), u.id, u.id::text, jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true), 'email', now(), now(), now() from u;

update public.perfis set papel = 'admin' where id = (select id from auth.users where email = 'admin@conectasocial.test');

insert into public.entidades (dono_id, slug, nome, causa, descricao, historia, cidade, uf, endereco, latitude, longitude, ano_fundacao, email_contato, telefone, site, logo_url, status)
select u.id, v.slug::text, v.nome::text, v.causa::text, v.descricao::text, v.historia::text, v.cidade::text, v.uf::text, v.endereco::text, v.latitude::float8, v.longitude::float8, v.ano_fundacao::int, v.email_contato::text, v.telefone::text, v.site::text, v.logo_url::text, v.status::text
from (values
  ('rotary.limeira.inovacao@conectasocial.test', 'rotary-club-limeira-inovacao', 'Rotary Club Limeira-Inovação', 'Saúde', 'Rotary Club do Distrito 4590, em Limeira, com reuniões às terças-feiras, às 20h.', 'Fundado em 2025, com o apadrinhamento do Rotaract Club de Limeira, o clube integra o Distrito 4590 do Rotary International (código RI 227204). No ano rotário 2026-27, participa da campanha Hepatite Zero, que busca eliminar as hepatites virais até 2030. Em 18 de julho de 2026, apoiou o Semil (Serviço Especializado em Moléstias Infectocontagiosas de Limeira) no Julho Amarelo, na Praça Toledo Barros, com testes rápidos de hepatites B e C, autotestes de HIV, kits de prevenção e vacinação. Fontes públicas: diretório de clubes do Distrito 4590, campanha Hepatite Zero e Diário de Limeira (29/06/2026).', 'Limeira', 'SP', 'Rua Augusto Sagioro, 185 - Parque Residencial Sthalberg', -22.5699766, -47.4206156, 2025, '', '', '', '/logos/rotary-club-limeira-inovacao.png', 'aprovada'),
  ('rotaract.araras.uniao@conectasocial.test', 'rotaract-club-araras-uniao', 'Rotaract Club Araras-União', 'Juventude e voluntariado', 'Rotaract Club do Distrito 4590 que reúne jovens voluntários em Araras, com reuniões semanais aos sábados.', 'Fundado em 14 de agosto de 2016, com o apadrinhamento dos Rotary Clubs de Araras, Araras-Sul e Araras-Alvorada, o clube integra o Distrito 4590 do Rotary International (código RI 215256). Em 2018, a Câmara Municipal aprovou o Dia Municipal do Rotaract em Araras, comemorado em 13 de março. Em abril de 2019, voluntários do clube plantaram 51 árvores na Avenida Goffredo Teixeira da Silva Telles, com a Prefeitura e o Cras Pró Arara. O clube também participou da Campanha Araras Sem Fome, criada por clubes de serviço da cidade durante a pandemia de covid-19. Fontes públicas: diretório de clubes do Distrito 4590, Notícias de Araras (15/10/2018), Prefeitura de Araras (29/04/2019) e Gazeta Ararense.', 'Araras', 'SP', 'Rua Dr. Armando Salles de Oliveira, 105 - Centro', -22.3547285, -47.3800262, 2016, '', '', 'https://www.instagram.com/rotaractararas/', '/logos/rotaract-club-araras-uniao.png', 'aprovada')
) as v(email, slug, nome, causa, descricao, historia, cidade, uf, endereco, latitude, longitude, ano_fundacao, email_contato, telefone, site, logo_url, status)
join auth.users u on u.email = v.email;

insert into public.novidades (entidade_id, titulo, texto, criado_em)
select e.id, v.titulo::text, v.texto::text, v.criado_em::timestamptz
from (values
  ('rotary-club-limeira-inovacao', 'Julho Amarelo na Praça Toledo Barros', 'No sábado, 18 de julho, das 8h às 13h, o clube apoiou o Semil na ação do Julho Amarelo na Praça Toledo Barros, com testes rápidos de hepatites B e C, autotestes de HIV, kits de prevenção e vacinação. Fonte: Diário de Limeira, 29/06/2026.', '2026-06-29T12:00:00Z'),
  ('rotaract-club-araras-uniao', 'Reconhecimento ao trabalho do clube', 'O clube agradeceu à vereadora Rosa pelas palavras e pelo reconhecimento ao trabalho feito em prol de Araras. Fonte: Instagram @rotaractararas, 15/11/2026.', '2026-11-15T12:00:00Z'),
  ('rotaract-club-araras-uniao', 'Novo projeto de saúde mental', 'Na 4ª reunião do ano rotário, o clube deu continuidade ao projeto de Libras e apresentou um novo projeto voltado à saúde mental. Fonte: Instagram @rotaractararas, 18/08/2026.', '2026-08-18T12:00:00Z'),
  ('rotaract-club-araras-uniao', 'Projeto Mãos que Falam', 'Na segunda reunião ordinária, o clube iniciou o projeto interno Mãos que Falam: a cada reunião, um associado apresenta uma palavra ou frase em Libras. Fonte: Instagram @rotaractararas, 02/08/2026.', '2026-08-02T12:00:00Z'),
  ('rotaract-club-araras-uniao', 'CODIRC 2025-26 em Limeira', 'O clube participou da CODIRC 2025-26, realizada em Limeira nos dias 6 e 7 de junho. Fonte: Instagram @rotaractararas, 21/06/2026.', '2026-06-21T12:00:00Z'),
  ('rotaract-club-araras-uniao', '68ª Conferência Distrital', 'O clube participou da 68ª Conferência Distrital do Distrito 4590 e vendeu bebidas beneficentes, com renda destinada à Fundação Rotária. Fonte: Instagram @rotaractararas, 09/06/2026.', '2026-06-09T12:00:00Z'),
  ('rotaract-club-araras-uniao', 'Doação de roupas à ALARA', 'A ALARA – Associação Laço Rosa de Araras recebeu uma doação de roupas do clube. Fonte: Instagram @alara.ong, 01/06/2026.', '2026-06-01T12:00:00Z'),
  ('rotaract-club-araras-uniao', 'Plantio de 51 árvores', 'Voluntários do clube plantaram 51 árvores na Avenida Goffredo Teixeira da Silva Telles, perto do lago do Jardim Ouro Verde, com a Prefeitura de Araras. As espécies foram escolhidas com o Cras Pró Arara. Fonte: Prefeitura de Araras, 29/04/2019.', '2019-04-29T12:00:00Z'),
  ('rotaract-club-araras-uniao', 'Dia Municipal do Rotaract', 'A Câmara Municipal de Araras aprovou por unanimidade o projeto que institui o Dia Municipal do Rotaract, em 13 de março. Fonte: Notícias de Araras, 15/10/2018.', '2018-10-15T12:00:00Z')
) as v(slug, titulo, texto, criado_em)
join public.entidades e on e.slug = v.slug;

