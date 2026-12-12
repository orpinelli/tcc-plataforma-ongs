# Supabase

Os dois MVPs usam o mesmo banco. Escolha **uma** opção.

## Opção 1 — Local (recomendada para o estudo)
Precisa do Docker Desktop aberto.
```bash
npm run iniciar
```
Faz tudo: sobe o Supabase, cria o `.env`, coloca os dados e abre os MVPs.

| Comando | O que faz |
| --- | --- |
| `npm run supabase:iniciar` | Liga o Supabase |
| `npm run env:local` | Cria `.env` com as chaves locais |
| `npm run seed` | Recria as contas e os clubes cadastrados |
| `npm run supabase:resetar` | Apaga o banco, reaplica as tabelas e os dados |
| `npm run supabase:parar` | Desliga |

Painel do banco local: http://127.0.0.1:54323

## Opção 2 — Nuvem (sem Docker)
1. Crie um projeto em https://supabase.com (plano gratuito).
2. **SQL Editor:** cole e rode o conteúdo de `supabase/migrations/20261130000000_esquema_inicial.sql`.
3. **Authentication › Sign In / Providers › Email:** desative **Confirm email** (para criar contas de teste sem e-mail).
4. **Authentication › URL Configuration:** em *Redirect URLs*, adicione `http://localhost:3001` e `http://localhost:3002`.
5. Copie `.env.example` para `.env` e preencha com os dados de **Project Settings › API**.
6. Rode:
   ```bash
   npm run iniciar:nuvem
   ```

> A chave `SUPABASE_SERVICE_ROLE_KEY` só é usada pelo script de dados de exemplo. Nunca a coloque no front-end nem no GitHub.

## Tabelas
| Tabela | Conteúdo |
| --- | --- |
| `perfis` | Nome e papel (admin ou entidade) de cada usuário |
| `entidades` | Dados da ONG e status (pendente, aprovada, rejeitada) |
| `necessidades` | O que a ONG precisa (dinheiro ou item), meta e arrecadado |
| `prestacoes_contas` | Como o dinheiro foi usado |

A segurança fica no banco (Row Level Security): o visitante só vê entidades aprovadas, a entidade só altera os próprios dados e só o administrador muda o status.
