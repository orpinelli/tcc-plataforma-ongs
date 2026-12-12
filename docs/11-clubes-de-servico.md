# Clubes de serviço cadastrados

A plataforma passou a se chamar **Conecta Social** e atende **ONGs e clubes de serviço**. Em 12/12/2026, os dados fictícios foram trocados pelos dados reais e públicos de dois clubes do Distrito 4590 do Rotary International. Os dados ficam em `scripts/dados/clubes.mjs`, com a fonte de cada campo.

## O que entrou na plataforma

| Campo | Rotary Club Limeira-Inovação | Rotaract Club Araras-União |
| --- | --- | --- |
| Cidade | Limeira/SP | Araras/SP |
| Código RI | 227204 | 215256 |
| Fundação | 2025 | 14/08/2016 |
| Padrinho(s) | Rotaract Club de Limeira | Rotary Clubs de Araras, Araras-Sul e Araras-Alvorada |
| Reuniões | Terças-feiras, 20h | Sábados, semanais |
| Endereço | Rua Augusto Sagioro, 185 – Parque Residencial Sthalberg | Rua Dr. Armando Salles de Oliveira, 105 – Centro |
| Causa na plataforma | Saúde | Juventude e voluntariado |
| Site | – | Instagram @rotaractararas |
| Novidades públicas | 1 (Julho Amarelo 2026) | 8 (de 2018 a 2026) |

**Ficaram vazias:** necessidades, campanhas, prestação de contas e galeria. Esses números não são públicos; os próprios clubes devem cadastrá-los. Telefones e e-mails pessoais de associados não foram usados. Os logos são círculos com a sigla do clube (LI e AU) e não reproduzem a marca do Rotary.

## Divergências entre as fontes

| Dado | Versões encontradas | Escolha na plataforma |
| --- | --- | --- |
| Fundação do Limeira-Inovação | 21/08/2025 (diretório atual) e 01/09/2025 (versão anterior) | Só o ano, 2025 |
| Endereço do Limeira-Inovação | Rua Santa Cruz, 754 (diretório) e Rua Augusto Sagioro, 185 (Hepatite Zero e Associação dos Rotarianos de Limeira) | Rua Augusto Sagioro, 185 |
| Fundação do Araras-União | 14/08/2016 (Distrito e imprensa) e "Desde 2017" (Instagram) | 2016 |
| Horário do Araras-União | 15h (diretório) e 17h (convite de 31/08/2026) | Sem horário |

## Fontes principais

- [Distrito 4590 – clubes de Rotary](https://mogiguacu.rotary4590.org.br/clubes/tipo/1/pagina/7) e [clubes de Rotaract](https://mogiguacu.rotary4590.org.br/clubes/tipo/3/pagina/1), consultados em 12/12/2026.
- [Hepatite Zero – Limeira-Inovação](https://hepatitezero.com/rc_clube/limeira-inovacao/).
- [Diário de Limeira, 29/06/2026 – Julho Amarelo](https://diariodelimeira.com.br/julho-amarelo-intensifica-testagem-e-vacinacao-contra-hepatites-virais-em-limeira/).
- [Notícias de Araras, 15/10/2018 – Dia Municipal do Rotaract](https://noticiasdeararas.com.br/2018/10/aprovado-projeto-que-institui-no-calendario-oficial-de-araras-o-dia-municipal-do-rotaract).
- [Prefeitura de Araras, 29/04/2019 – plantio de mudas](https://www.araras.sp.gov.br/noticias/21499).
- [Gazeta Ararense – Campanha Araras Sem Fome](https://www.gazetaararense.com.br/post/clubes-de-servi%C3%A7o-criam-a-campanha-araras-sem-fome-para-ajudar-fam%C3%ADlias-vulner%C3%A1veis).
- [Instagram @rotaractararas](https://www.instagram.com/rotaractararas/) e [Instagram @alara.ong](https://www.instagram.com/alara.ong/p/DZD7_pdtLUc/).

O acervo completo (34 fontes consultadas, diretorias, projetos, eventos e pendências) está no documento "Acervo institucional – Rotary Club Limeira-Inovação e Rotaract Club Araras-União" e na planilha que o acompanha, fora do repositório.

## Contas de acesso

As contas usam o domínio reservado `conectasocial.test`. Como os clubes são reais, as senhas não ficam no repositório: o seed gera senhas aleatórias (ou usa `SENHA_CONTAS` do `.env`, no Supabase local), e `node scripts/definir-senha.mjs <e-mail>` define uma nova.

## Efeito nas medições

- **Métricas de código e as 13 mudanças:** não mudam, porque medem o código e o histórico do Git.
- **Avaliação do assistente:** refeita com 20 perguntas novas sobre os clubes (`metricas/avaliacao-rag/perguntas.json`), com uma métrica a mais: a resposta traz o fato esperado.
- **Teste de carga:** refeito com os dados novos.
- **Testes de ponta a ponta:** usam os clubes e uma entidade temporária de teste para necessidades e doação.
