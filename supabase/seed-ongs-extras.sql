-- 20 ONGs de exemplo extras (gerado por scripts/gerar-seed-extras.mjs). Senha das contas: Tcc@2026
-- Pode ser rodado mais de uma vez: apaga e recria essas contas.
delete from auth.users where email in ('maos-que-alimentam@exemplo.org', 'instituto-aprender-juntos@exemplo.org', 'lar-bem-viver@exemplo.org', 'abrigo-quatro-patas@exemplo.org', 'rede-verde-cerrado@exemplo.org', 'casa-acolher-mulheres@exemplo.org', 'projeto-bola-na-rede@exemplo.org', 'associacao-incluir@exemplo.org', 'teto-solidario-manaus@exemplo.org', 'ponto-de-cultura-raizes@exemplo.org', 'sorriso-de-crianca@exemplo.org', 'banco-de-alimentos-vale@exemplo.org', 'patinhas-de-floripa@exemplo.org', 'saude-em-movimento@exemplo.org', 'biblioteca-comunitaria-ler-mais@exemplo.org', 'recicla-bairro@exemplo.org', 'amparo-idosos-natal@exemplo.org', 'musica-para-todos@exemplo.org', 'abraco-solidario@exemplo.org', 'horta-viva-comunidade@exemplo.org');

with dados(email, nome) as (values
  ('maos-que-alimentam@exemplo.org', 'Responsável Mãos que Alimentam'),
  ('instituto-aprender-juntos@exemplo.org', 'Responsável Instituto Aprender Juntos'),
  ('lar-bem-viver@exemplo.org', 'Responsável Lar Bem-Viver'),
  ('abrigo-quatro-patas@exemplo.org', 'Responsável Abrigo Quatro Patas'),
  ('rede-verde-cerrado@exemplo.org', 'Responsável Rede Verde Cerrado'),
  ('casa-acolher-mulheres@exemplo.org', 'Responsável Casa Acolher Mulheres'),
  ('projeto-bola-na-rede@exemplo.org', 'Responsável Projeto Bola na Rede'),
  ('associacao-incluir@exemplo.org', 'Responsável Associação Incluir'),
  ('teto-solidario-manaus@exemplo.org', 'Responsável Teto Solidário Manaus'),
  ('ponto-de-cultura-raizes@exemplo.org', 'Responsável Ponto de Cultura Raízes'),
  ('sorriso-de-crianca@exemplo.org', 'Responsável Sorriso de Criança'),
  ('banco-de-alimentos-vale@exemplo.org', 'Responsável Banco de Alimentos Vale'),
  ('patinhas-de-floripa@exemplo.org', 'Responsável Patinhas de Floripa'),
  ('saude-em-movimento@exemplo.org', 'Responsável Saúde em Movimento'),
  ('biblioteca-comunitaria-ler-mais@exemplo.org', 'Responsável Biblioteca Comunitária Ler Mais'),
  ('recicla-bairro@exemplo.org', 'Responsável Recicla Bairro'),
  ('amparo-idosos-natal@exemplo.org', 'Responsável Amparo Idosos Natal'),
  ('musica-para-todos@exemplo.org', 'Responsável Música para Todos'),
  ('abraco-solidario@exemplo.org', 'Responsável Abraço Solidário'),
  ('horta-viva-comunidade@exemplo.org', 'Responsável Horta Viva Comunidade')
), u as (
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
  select '00000000-0000-0000-0000-000000000000', gen_random_uuid(), 'authenticated', 'authenticated', d.email, extensions.crypt('Tcc@2026', extensions.gen_salt('bf')), now(),
         '{"provider":"email","providers":["email"]}', jsonb_build_object('nome', d.nome), now(), now(), '', '', '', ''
  from dados d
  returning id, email
)
insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
select gen_random_uuid(), u.id, u.id::text, jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true), 'email', now(), now(), now() from u;

insert into public.entidades (dono_id, slug, nome, causa, descricao, historia, cidade, uf, endereco, latitude, longitude, ano_fundacao, email_contato, logo_url, status)
select u.id, v.slug::text, v.nome::text, v.causa::text, v.descricao::text, v.historia::text, v.cidade::text, v.uf::text, v.endereco::text, v.latitude::float8, v.longitude::float8, v.ano_fundacao::int, v.email_contato::text, v.logo_url::text, v.status::text
from (values
  ('maos-que-alimentam@exemplo.org', 'maos-que-alimentam', 'Mãos que Alimentam', 'Combate à fome', 'Distribui cestas básicas e refeições para famílias em insegurança alimentar.', 'Em atividade desde 2009. Distribui cestas básicas e refeições para famílias em insegurança alimentar. Todo o trabalho é feito por voluntários e mantido por doações.', 'Recife', 'PE', 'Rua da Aurora, 300 - Boa Vista', -8.0476, -34.877, 2009, 'maos-que-alimentam@exemplo.org', '/logos/maos-que-alimentam.png', 'aprovada'),
  ('instituto-aprender-juntos@exemplo.org', 'instituto-aprender-juntos', 'Instituto Aprender Juntos', 'Educação', 'Reforço escolar e alfabetização de jovens e adultos.', 'Em atividade desde 2014. Reforço escolar e alfabetização de jovens e adultos. Todo o trabalho é feito por voluntários e mantido por doações.', 'Salvador', 'BA', 'Av. Sete de Setembro, 1500 - Centro', -12.9714, -38.5014, 2014, 'instituto-aprender-juntos@exemplo.org', '/logos/instituto-aprender-juntos.png', 'aprovada'),
  ('lar-bem-viver@exemplo.org', 'lar-bem-viver', 'Lar Bem-Viver', 'Idosos', 'Casa de longa permanência para idosos sem apoio familiar.', 'Em atividade desde 1995. Casa de longa permanência para idosos sem apoio familiar. Todo o trabalho é feito por voluntários e mantido por doações.', 'Belo Horizonte', 'MG', 'Rua dos Guajajaras, 800 - Centro', -19.9167, -43.9345, 1995, 'lar-bem-viver@exemplo.org', '/logos/lar-bem-viver.png', 'aprovada'),
  ('abrigo-quatro-patas@exemplo.org', 'abrigo-quatro-patas', 'Abrigo Quatro Patas', 'Proteção animal', 'Resgate e adoção de cães e gatos abandonados.', 'Em atividade desde 2012. Resgate e adoção de cães e gatos abandonados. Todo o trabalho é feito por voluntários e mantido por doações.', 'Curitiba', 'PR', 'Rua XV de Novembro, 2100 - Alto da XV', -25.4284, -49.2733, 2012, 'abrigo-quatro-patas@exemplo.org', '/logos/abrigo-quatro-patas.png', 'aprovada'),
  ('rede-verde-cerrado@exemplo.org', 'rede-verde-cerrado', 'Rede Verde Cerrado', 'Meio ambiente', 'Plantio de mudas nativas e educação ambiental em escolas.', 'Em atividade desde 2016. Plantio de mudas nativas e educação ambiental em escolas. Todo o trabalho é feito por voluntários e mantido por doações.', 'Brasília', 'DF', 'SCS Quadra 2 - Asa Sul', -15.7939, -47.8828, 2016, 'rede-verde-cerrado@exemplo.org', '/logos/rede-verde-cerrado.png', 'aprovada'),
  ('casa-acolher-mulheres@exemplo.org', 'casa-acolher-mulheres', 'Casa Acolher Mulheres', 'Mulheres', 'Acolhimento e capacitação profissional para mulheres.', 'Em atividade desde 2011. Acolhimento e capacitação profissional para mulheres. Todo o trabalho é feito por voluntários e mantido por doações.', 'Porto Alegre', 'RS', 'Rua dos Andradas, 1000 - Centro Histórico', -30.0346, -51.2177, 2011, 'casa-acolher-mulheres@exemplo.org', '/logos/casa-acolher-mulheres.png', 'aprovada'),
  ('projeto-bola-na-rede@exemplo.org', 'projeto-bola-na-rede', 'Projeto Bola na Rede', 'Esporte', 'Futebol e reforço escolar para crianças e adolescentes.', 'Em atividade desde 2015. Futebol e reforço escolar para crianças e adolescentes. Todo o trabalho é feito por voluntários e mantido por doações.', 'Rio de Janeiro', 'RJ', 'Rua da Passagem, 120 - Botafogo', -22.9068, -43.1729, 2015, 'projeto-bola-na-rede@exemplo.org', '/logos/projeto-bola-na-rede.png', 'aprovada'),
  ('associacao-incluir@exemplo.org', 'associacao-incluir', 'Associação Incluir', 'Pessoas com deficiência', 'Terapias e inclusão de pessoas com deficiência.', 'Em atividade desde 2008. Terapias e inclusão de pessoas com deficiência. Todo o trabalho é feito por voluntários e mantido por doações.', 'Fortaleza', 'CE', 'Av. Santos Dumont, 2000 - Aldeota', -3.7319, -38.5267, 2008, 'associacao-incluir@exemplo.org', '/logos/associacao-incluir.png', 'aprovada'),
  ('teto-solidario-manaus@exemplo.org', 'teto-solidario-manaus', 'Teto Solidário Manaus', 'Moradia', 'Reformas emergenciais em moradias precárias.', 'Em atividade desde 2020. Reformas emergenciais em moradias precárias. Todo o trabalho é feito por voluntários e mantido por doações.', 'Manaus', 'AM', 'Av. Eduardo Ribeiro, 500 - Centro', -3.119, -60.0217, 2020, 'teto-solidario-manaus@exemplo.org', '/logos/teto-solidario-manaus.png', 'pendente'),
  ('ponto-de-cultura-raizes@exemplo.org', 'ponto-de-cultura-raizes', 'Ponto de Cultura Raízes', 'Cultura', 'Oficinas de música, dança e artesanato maranhense.', 'Em atividade desde 2007. Oficinas de música, dança e artesanato maranhense. Todo o trabalho é feito por voluntários e mantido por doações.', 'São Luís', 'MA', 'Rua Portugal, 200 - Praia Grande', -2.5307, -44.3068, 2007, 'ponto-de-cultura-raizes@exemplo.org', '/logos/ponto-de-cultura-raizes.png', 'aprovada'),
  ('sorriso-de-crianca@exemplo.org', 'sorriso-de-crianca', 'Sorriso de Criança', 'Crianças', 'Atividades no contraturno e apoio a famílias com crianças pequenas.', 'Em atividade desde 2013. Atividades no contraturno e apoio a famílias com crianças pequenas. Todo o trabalho é feito por voluntários e mantido por doações.', 'Goiânia', 'GO', 'Av. Goiás, 900 - Setor Central', -16.6869, -49.2648, 2013, 'sorriso-de-crianca@exemplo.org', '/logos/sorriso-de-crianca.png', 'aprovada'),
  ('banco-de-alimentos-vale@exemplo.org', 'banco-de-alimentos-vale', 'Banco de Alimentos Vale', 'Combate à fome', 'Arrecada alimentos e repassa a 40 entidades da região.', 'Em atividade desde 2017. Arrecada alimentos e repassa a 40 entidades da região. Todo o trabalho é feito por voluntários e mantido por doações.', 'São José dos Campos', 'SP', 'Rua Sete de Setembro, 400 - Centro', -23.2237, -45.9009, 2017, 'banco-de-alimentos-vale@exemplo.org', '/logos/banco-de-alimentos-vale.png', 'aprovada'),
  ('patinhas-de-floripa@exemplo.org', 'patinhas-de-floripa', 'Patinhas de Floripa', 'Proteção animal', 'Castração e cuidados veterinários para animais de rua.', 'Em atividade desde 2018. Castração e cuidados veterinários para animais de rua. Todo o trabalho é feito por voluntários e mantido por doações.', 'Florianópolis', 'SC', 'Rua Felipe Schmidt, 700 - Centro', -27.5954, -48.548, 2018, 'patinhas-de-floripa@exemplo.org', '/logos/patinhas-de-floripa.png', 'aprovada'),
  ('saude-em-movimento@exemplo.org', 'saude-em-movimento', 'Saúde em Movimento', 'Saúde', 'Mutirões de saúde e prevenção em bairros periféricos.', 'Em atividade desde 2010. Mutirões de saúde e prevenção em bairros periféricos. Todo o trabalho é feito por voluntários e mantido por doações.', 'Belém', 'PA', 'Av. Presidente Vargas, 600 - Campina', -1.4558, -48.4902, 2010, 'saude-em-movimento@exemplo.org', '/logos/saude-em-movimento.png', 'aprovada'),
  ('biblioteca-comunitaria-ler-mais@exemplo.org', 'biblioteca-comunitaria-ler-mais', 'Biblioteca Comunitária Ler Mais', 'Educação', 'Biblioteca aberta e clube de leitura para todas as idades.', 'Em atividade desde 2019. Biblioteca aberta e clube de leitura para todas as idades. Todo o trabalho é feito por voluntários e mantido por doações.', 'Campinas', 'SP', 'Rua Barão de Jaguara, 1100 - Centro', -22.9099, -47.0626, 2019, 'biblioteca-comunitaria-ler-mais@exemplo.org', '/logos/biblioteca-comunitaria-ler-mais.png', 'aprovada'),
  ('recicla-bairro@exemplo.org', 'recicla-bairro', 'Recicla Bairro', 'Meio ambiente', 'Coleta seletiva com renda para catadores locais.', 'Em atividade desde 2016. Coleta seletiva com renda para catadores locais. Todo o trabalho é feito por voluntários e mantido por doações.', 'Santos', 'SP', 'Rua XV de Novembro, 150 - Centro', -23.9608, -46.3336, 2016, 'recicla-bairro@exemplo.org', '/logos/recicla-bairro.png', 'aprovada'),
  ('amparo-idosos-natal@exemplo.org', 'amparo-idosos-natal', 'Amparo Idosos Natal', 'Idosos', 'Centro-dia com atividades e alimentação para idosos.', 'Em atividade desde 2004. Centro-dia com atividades e alimentação para idosos. Todo o trabalho é feito por voluntários e mantido por doações.', 'Natal', 'RN', 'Av. Rio Branco, 300 - Cidade Alta', -5.7945, -35.211, 2004, 'amparo-idosos-natal@exemplo.org', '/logos/amparo-idosos-natal.png', 'aprovada'),
  ('musica-para-todos@exemplo.org', 'musica-para-todos', 'Música para Todos', 'Cultura', 'Aulas gratuitas de música e orquestra jovem.', 'Em atividade desde 2012. Aulas gratuitas de música e orquestra jovem. Todo o trabalho é feito por voluntários e mantido por doações.', 'Piracicaba', 'SP', 'Rua Moraes Barros, 900 - Centro', -22.73, -47.648, 2012, 'musica-para-todos@exemplo.org', '/logos/musica-para-todos.png', 'aprovada'),
  ('abraco-solidario@exemplo.org', 'abraco-solidario', 'Abraço Solidário', 'Moradia', 'Apoio à população em situação de rua: banho, roupas e encaminhamento.', 'Em atividade desde 2014. Apoio à população em situação de rua: banho, roupas e encaminhamento. Todo o trabalho é feito por voluntários e mantido por doações.', 'São Paulo', 'SP', 'Rua Direita, 250 - Sé', -23.5505, -46.6333, 2014, 'abraco-solidario@exemplo.org', '/logos/abraco-solidario.png', 'aprovada'),
  ('horta-viva-comunidade@exemplo.org', 'horta-viva-comunidade', 'Horta Viva Comunidade', 'Combate à fome', 'Hortas comunitárias que abastecem cozinhas solidárias.', 'Em atividade desde 2022. Hortas comunitárias que abastecem cozinhas solidárias. Todo o trabalho é feito por voluntários e mantido por doações.', 'Ribeirão Preto', 'SP', 'Rua Visconde de Inhaúma, 600 - Centro', -21.17, -47.81, 2022, 'horta-viva-comunidade@exemplo.org', '/logos/horta-viva-comunidade.png', 'pendente')
) as v(email, slug, nome, causa, descricao, historia, cidade, uf, endereco, latitude, longitude, ano_fundacao, email_contato, logo_url, status)
join auth.users u on u.email = v.email;

insert into public.necessidades (entidade_id, tipo, titulo, descricao, meta, arrecadado, unidade)
select e.id, v.tipo::text, v.titulo::text, v.descricao::text, v.meta::numeric, v.arrecadado::numeric, v.unidade::text
from (values
  ('maos-que-alimentam', 'dinheiro', 'Compra de alimentos do mês', '', 8000, 1600, ''),
  ('maos-que-alimentam', 'item', 'Cestas básicas', '', 200, 180, 'cestas'),
  ('instituto-aprender-juntos', 'dinheiro', 'Bolsas para educadores', '', 6000, 3420, ''),
  ('instituto-aprender-juntos', 'item', 'Kits de material escolar', '', 150, 107, 'kits'),
  ('lar-bem-viver', 'dinheiro', 'Reforma dos quartos', '', 12000, 2880, ''),
  ('lar-bem-viver', 'item', 'Fraldas geriátricas', '', 300, 264, 'pacotes'),
  ('abrigo-quatro-patas', 'dinheiro', 'Mutirão de castração', '', 7000, 4270, ''),
  ('abrigo-quatro-patas', 'item', 'Ração', '', 500, 348, 'kg'),
  ('rede-verde-cerrado', 'dinheiro', 'Viveiro de mudas', '', 5000, 1400, ''),
  ('rede-verde-cerrado', 'item', 'Mudas nativas', '', 1000, 860, 'mudas'),
  ('casa-acolher-mulheres', 'dinheiro', 'Curso de capacitação', '', 9000, 5850, ''),
  ('casa-acolher-mulheres', 'item', 'Kits de higiene', '', 120, 81, 'kits'),
  ('projeto-bola-na-rede', 'dinheiro', 'Transporte para campeonatos', '', 4000, 1280, ''),
  ('projeto-bola-na-rede', 'item', 'Uniformes', '', 60, 50, 'uniformes'),
  ('associacao-incluir', 'dinheiro', 'Sessões de fisioterapia', '', 10000, 6900, ''),
  ('associacao-incluir', 'item', 'Cadeiras de rodas', '', 8, 5, 'cadeiras'),
  ('teto-solidario-manaus', 'dinheiro', 'Material de construção', '', 15000, 5400, ''),
  ('teto-solidario-manaus', 'item', 'Cobertores', '', 400, 328, 'cobertores'),
  ('ponto-de-cultura-raizes', 'dinheiro', 'Instrumentos musicais', '', 7000, 5110, ''),
  ('ponto-de-cultura-raizes', 'item', 'Figurinos', '', 50, 32, 'peças'),
  ('sorriso-de-crianca', 'dinheiro', 'Lanches do contraturno', '', 5000, 2000, ''),
  ('sorriso-de-crianca', 'item', 'Brinquedos educativos', '', 100, 80, 'brinquedos'),
  ('banco-de-alimentos-vale', 'dinheiro', 'Compra de alimentos do mês', '', 8000, 6160, ''),
  ('banco-de-alimentos-vale', 'item', 'Cestas básicas', '', 200, 123, 'cestas'),
  ('patinhas-de-floripa', 'dinheiro', 'Mutirão de castração', '', 7000, 3080, ''),
  ('patinhas-de-floripa', 'item', 'Ração', '', 500, 390, 'kg'),
  ('saude-em-movimento', 'dinheiro', 'Exames de rotina', '', 9000, 7290, ''),
  ('saude-em-movimento', 'item', 'Kits de primeiros socorros', '', 80, 48, 'kits'),
  ('biblioteca-comunitaria-ler-mais', 'dinheiro', 'Bolsas para educadores', '', 6000, 2880, ''),
  ('biblioteca-comunitaria-ler-mais', 'item', 'Kits de material escolar', '', 150, 114, 'kits'),
  ('recicla-bairro', 'dinheiro', 'Viveiro de mudas', '', 5000, 4250, ''),
  ('recicla-bairro', 'item', 'Mudas nativas', '', 1000, 575, 'mudas'),
  ('amparo-idosos-natal', 'dinheiro', 'Reforma dos quartos', '', 12000, 6240, ''),
  ('amparo-idosos-natal', 'item', 'Fraldas geriátricas', '', 300, 222, 'pacotes'),
  ('musica-para-todos', 'dinheiro', 'Instrumentos musicais', '', 7000, 6230, ''),
  ('musica-para-todos', 'item', 'Figurinos', '', 50, 28, 'peças'),
  ('abraco-solidario', 'dinheiro', 'Material de construção', '', 15000, 8400, ''),
  ('abraco-solidario', 'item', 'Cobertores', '', 400, 288, 'cobertores'),
  ('horta-viva-comunidade', 'dinheiro', 'Compra de alimentos do mês', '', 8000, 1840, ''),
  ('horta-viva-comunidade', 'item', 'Cestas básicas', '', 200, 177, 'cestas')
) as v(slug, tipo, titulo, descricao, meta, arrecadado, unidade)
join public.entidades e on e.slug = v.slug;

insert into public.prestacoes_contas (entidade_id, data, descricao, categoria, valor)
select e.id, v.data::date, v.descricao::text, v.categoria::text, v.valor::numeric
from (values
  ('maos-que-alimentam', '2026-08-05', 'Compras do mês', 'Alimentação', 400),
  ('maos-que-alimentam', '2026-09-14', 'Contas de água e luz', 'Manutenção', 657),
  ('maos-que-alimentam', '2026-10-23', 'Materiais para as atividades', 'Outros', 914),
  ('instituto-aprender-juntos', '2026-08-12', 'Compras do mês', 'Alimentação', 531),
  ('instituto-aprender-juntos', '2026-09-21', 'Contas de água e luz', 'Manutenção', 788),
  ('instituto-aprender-juntos', '2026-10-08', 'Materiais para as atividades', 'Educação', 1045),
  ('lar-bem-viver', '2026-08-19', 'Compras do mês', 'Alimentação', 662),
  ('lar-bem-viver', '2026-09-06', 'Contas de água e luz', 'Manutenção', 919),
  ('lar-bem-viver', '2026-10-15', 'Materiais para as atividades', 'Saúde', 1176),
  ('abrigo-quatro-patas', '2026-08-26', 'Compras do mês', 'Alimentação', 793),
  ('abrigo-quatro-patas', '2026-09-13', 'Contas de água e luz', 'Manutenção', 1050),
  ('abrigo-quatro-patas', '2026-10-22', 'Materiais para as atividades', 'Saúde', 1307),
  ('rede-verde-cerrado', '2026-08-11', 'Compras do mês', 'Alimentação', 924),
  ('rede-verde-cerrado', '2026-09-20', 'Contas de água e luz', 'Manutenção', 1181),
  ('rede-verde-cerrado', '2026-10-07', 'Materiais para as atividades', 'Outros', 1438),
  ('casa-acolher-mulheres', '2026-08-18', 'Compras do mês', 'Alimentação', 1055),
  ('casa-acolher-mulheres', '2026-09-05', 'Contas de água e luz', 'Manutenção', 1312),
  ('casa-acolher-mulheres', '2026-10-14', 'Materiais para as atividades', 'Outros', 1569),
  ('projeto-bola-na-rede', '2026-08-25', 'Compras do mês', 'Alimentação', 1186),
  ('projeto-bola-na-rede', '2026-09-12', 'Contas de água e luz', 'Manutenção', 1443),
  ('projeto-bola-na-rede', '2026-10-21', 'Materiais para as atividades', 'Outros', 1700),
  ('associacao-incluir', '2026-08-10', 'Compras do mês', 'Alimentação', 1317),
  ('associacao-incluir', '2026-09-19', 'Contas de água e luz', 'Manutenção', 1574),
  ('associacao-incluir', '2026-10-06', 'Materiais para as atividades', 'Saúde', 1831),
  ('teto-solidario-manaus', '2026-08-17', 'Compras do mês', 'Alimentação', 1448),
  ('teto-solidario-manaus', '2026-09-26', 'Contas de água e luz', 'Manutenção', 1705),
  ('teto-solidario-manaus', '2026-10-13', 'Materiais para as atividades', 'Outros', 1962),
  ('ponto-de-cultura-raizes', '2026-08-24', 'Compras do mês', 'Alimentação', 1579),
  ('ponto-de-cultura-raizes', '2026-09-11', 'Contas de água e luz', 'Manutenção', 1836),
  ('ponto-de-cultura-raizes', '2026-10-20', 'Materiais para as atividades', 'Outros', 2093),
  ('sorriso-de-crianca', '2026-08-09', 'Compras do mês', 'Alimentação', 1710),
  ('sorriso-de-crianca', '2026-09-18', 'Contas de água e luz', 'Manutenção', 1967),
  ('sorriso-de-crianca', '2026-10-05', 'Materiais para as atividades', 'Educação', 2224),
  ('banco-de-alimentos-vale', '2026-08-16', 'Compras do mês', 'Alimentação', 1841),
  ('banco-de-alimentos-vale', '2026-09-25', 'Contas de água e luz', 'Manutenção', 2098),
  ('banco-de-alimentos-vale', '2026-10-12', 'Materiais para as atividades', 'Outros', 2355),
  ('patinhas-de-floripa', '2026-08-23', 'Compras do mês', 'Alimentação', 1972),
  ('patinhas-de-floripa', '2026-09-10', 'Contas de água e luz', 'Manutenção', 2229),
  ('patinhas-de-floripa', '2026-10-19', 'Materiais para as atividades', 'Saúde', 2486),
  ('saude-em-movimento', '2026-08-08', 'Compras do mês', 'Alimentação', 2103),
  ('saude-em-movimento', '2026-09-17', 'Contas de água e luz', 'Manutenção', 2360),
  ('saude-em-movimento', '2026-10-26', 'Materiais para as atividades', 'Saúde', 2617),
  ('biblioteca-comunitaria-ler-mais', '2026-08-15', 'Compras do mês', 'Alimentação', 2234),
  ('biblioteca-comunitaria-ler-mais', '2026-09-24', 'Contas de água e luz', 'Manutenção', 2491),
  ('biblioteca-comunitaria-ler-mais', '2026-10-11', 'Materiais para as atividades', 'Educação', 2748),
  ('recicla-bairro', '2026-08-22', 'Compras do mês', 'Alimentação', 2365),
  ('recicla-bairro', '2026-09-09', 'Contas de água e luz', 'Manutenção', 2622),
  ('recicla-bairro', '2026-10-18', 'Materiais para as atividades', 'Outros', 2879),
  ('amparo-idosos-natal', '2026-08-07', 'Compras do mês', 'Alimentação', 2496),
  ('amparo-idosos-natal', '2026-09-16', 'Contas de água e luz', 'Manutenção', 2753),
  ('amparo-idosos-natal', '2026-10-25', 'Materiais para as atividades', 'Saúde', 410),
  ('musica-para-todos', '2026-08-14', 'Compras do mês', 'Alimentação', 2627),
  ('musica-para-todos', '2026-09-23', 'Contas de água e luz', 'Manutenção', 2884),
  ('musica-para-todos', '2026-10-10', 'Materiais para as atividades', 'Outros', 541),
  ('abraco-solidario', '2026-08-21', 'Compras do mês', 'Alimentação', 2758),
  ('abraco-solidario', '2026-09-08', 'Contas de água e luz', 'Manutenção', 415),
  ('abraco-solidario', '2026-10-17', 'Materiais para as atividades', 'Outros', 672),
  ('horta-viva-comunidade', '2026-08-06', 'Compras do mês', 'Alimentação', 2889),
  ('horta-viva-comunidade', '2026-09-15', 'Contas de água e luz', 'Manutenção', 546),
  ('horta-viva-comunidade', '2026-10-24', 'Materiais para as atividades', 'Outros', 803)
) as v(slug, data, descricao, categoria, valor)
join public.entidades e on e.slug = v.slug;

insert into public.campanhas (entidade_id, titulo, descricao, meta, arrecadado, termina_em)
select e.id, v.titulo::text, v.descricao::text, v.meta::numeric, v.arrecadado::numeric, v.termina_em::date
from (values
  ('maos-que-alimentam', 'Campanha de fim de ano', 'Ajude a fechar o ano com as contas em dia.', 5000, 1000, '2026-12-10'),
  ('abrigo-quatro-patas', 'Campanha de fim de ano', 'Ajude a fechar o ano com as contas em dia.', 5000, 3050, '2026-12-13'),
  ('projeto-bola-na-rede', 'Campanha de fim de ano', 'Ajude a fechar o ano com as contas em dia.', 5000, 1600, '2026-12-16'),
  ('ponto-de-cultura-raizes', 'Campanha de fim de ano', 'Ajude a fechar o ano com as contas em dia.', 5000, 3650, '2026-12-19'),
  ('patinhas-de-floripa', 'Campanha de fim de ano', 'Ajude a fechar o ano com as contas em dia.', 5000, 2200, '2026-12-22'),
  ('recicla-bairro', 'Campanha de fim de ano', 'Ajude a fechar o ano com as contas em dia.', 5000, 4250, '2026-12-25'),
  ('abraco-solidario', 'Campanha de fim de ano', 'Ajude a fechar o ano com as contas em dia.', 5000, 2800, '2026-12-28')
) as v(slug, titulo, descricao, meta, arrecadado, termina_em)
join public.entidades e on e.slug = v.slug;

insert into public.novidades (entidade_id, titulo, texto, criado_em)
select e.id, v.titulo::text, v.texto::text, v.criado_em::timestamptz
from (values
  ('maos-que-alimentam', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-29T12:00:00Z'),
  ('lar-bem-viver', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-27T12:00:00Z'),
  ('rede-verde-cerrado', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-25T12:00:00Z'),
  ('projeto-bola-na-rede', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-23T12:00:00Z'),
  ('teto-solidario-manaus', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-21T12:00:00Z'),
  ('sorriso-de-crianca', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-19T12:00:00Z'),
  ('patinhas-de-floripa', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-17T12:00:00Z'),
  ('biblioteca-comunitaria-ler-mais', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-15T12:00:00Z'),
  ('amparo-idosos-natal', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-13T12:00:00Z'),
  ('abraco-solidario', 'Obrigado pelo apoio!', 'Neste mês, ampliamos o atendimento graças às doações recebidas.', '2026-11-11T12:00:00Z')
) as v(slug, titulo, texto, criado_em)
join public.entidades e on e.slug = v.slug;

-- Logos das 4 ONGs originais.
update public.entidades set logo_url = '/logos/lar-esperanca.png' where slug = 'lar-esperanca' and logo_url = '';
update public.entidades set logo_url = '/logos/instituto-semear.png' where slug = 'instituto-semear' and logo_url = '';
update public.entidades set logo_url = '/logos/patas-unidas.png' where slug = 'patas-unidas' and logo_url = '';
update public.entidades set logo_url = '/logos/cozinha-solidaria-vila-nova.png' where slug = 'cozinha-solidaria-vila-nova' and logo_url = '';
