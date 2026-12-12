# Publicação (Supabase na nuvem + Vercel)

São três sites, todos do mesmo repositório:

| Projeto na Vercel | Pasta (Root Directory) | Endereço |
| --- | --- | --- |
| `mvp-a-sem-padroes` | `mvp-a-sem-padroes` | https://mvp-a-sem-padroes.vercel.app |
| `mvp-b-com-padroes` | `mvp-b-com-padroes` | https://mvp-b-com-padroes.vercel.app |
| `painel-tcc` | `painel-tcc` | https://painel-tcc-ruddy.vercel.app |

## Supabase na nuvem
Projeto `tcc-plataforma-ongs` (região São Paulo), já com as tabelas, as regras de segurança e os clubes cadastrados.

Ajustes manuais no painel do Supabase:
1. **Authentication › URL Configuration:** *Site URL* = endereço do MVP A; em *Redirect URLs*, adicione os endereços dos dois MVPs.
2. **Authentication › Sign In / Providers › Email:** desative **Confirm email** se quiser criar contas de teste sem confirmar o e-mail.

Para recriar os dados: rode `supabase/seed-nuvem.sql` no **SQL Editor** (gerado por `node scripts/gerar-seed-sql.mjs`). As contas recebem senhas aleatórias; defina-as com `node scripts/definir-senha.mjs <e-mail>`.

## Ativar o assistente (RAG) na nuvem
1. Cadastre `GEMINI_API_KEY` nos projetos `mvp-a-sem-padroes` e `mvp-b-com-padroes` (*Settings › Environment Variables*) e clique em **Redeploy**.
2. Indexe os dados uma única vez, por **uma** destas opções:
   - **Sem instalar nada:** entre como cada clube (`rotary.limeira.inovacao@` e `rotaract.araras.uniao@conectasocial.test`), abra **Dados da entidade** e clique em **Salvar alterações**.
   - **Pelo computador:** no `.env` da raiz, coloque `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (Supabase › *Project Settings › API Keys*) e `GEMINI_API_KEY`; rode `npm run rag:indexar`.

## Variáveis de ambiente na Vercel

| Variável | MVP A | MVP B | Painel | Pública? |
| --- | :---: | :---: | :---: | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | ✓ | ✓ | ✓ | Sim |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✓ | ✓ | ✓ | Sim (chave pública) |
| `GEMINI_API_KEY` | ✓ | ✓ | | **Não. Você cadastra.** |
| `NEXT_PUBLIC_URL_MVP_A` / `_B` | | | ✓ | Sim |
| `VERCEL_TOKEN` | | | ✓ | **Não. Você cadastra** (página "Entrega" do painel) |

### Token da Vercel para o painel
1. Em https://vercel.com/account/settings/tokens, crie um token com escopo no time `gabriel-orpinellis-projects` e validade curta.
2. No projeto `painel-tcc`: *Settings › Environment Variables*, adicione `VERCEL_TOKEN` (marque **Sensitive**, ambiente Production).
3. Clique em **Redeploy**. A página **Entrega** passa a mostrar último deploy, duração do build e taxa de sucesso.

## Atualizar o painel com novas métricas
```bash
npm run escalabilidade
npm run metricas
git add -A && git commit -m "Atualiza métricas" && git push
```
A Vercel publica de novo sozinha a cada `push`.
