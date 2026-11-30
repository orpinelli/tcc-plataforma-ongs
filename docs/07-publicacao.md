# Publicação (Supabase na nuvem + Vercel)

São três sites, todos do mesmo repositório:

| Projeto na Vercel | Pasta (Root Directory) | O que é |
| --- | --- | --- |
| `tcc-mvp-a` | `mvp-a-sem-padroes` | MVP A |
| `tcc-mvp-b` | `mvp-b-com-padroes` | MVP B |
| `tcc-painel` | `painel-tcc` | Painel de monitoramento |

## Supabase na nuvem
Projeto `tcc-plataforma-ongs` (região São Paulo), já com as tabelas, as regras de segurança e os dados de exemplo.

Ajustes manuais no painel do Supabase:
1. **Authentication › URL Configuration:** *Site URL* = endereço do MVP A; em *Redirect URLs*, adicione os endereços dos dois MVPs.
2. **Authentication › Sign In / Providers › Email:** desative **Confirm email** se quiser criar contas de teste sem confirmar o e-mail.

Para recriar os dados: rode `supabase/seed-nuvem.sql` no **SQL Editor**.

## Variáveis de ambiente na Vercel

| Variável | MVP A | MVP B | Painel | Pública? |
| --- | :---: | :---: | :---: | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | ✓ | ✓ | ✓ | Sim |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✓ | ✓ | ✓ | Sim (chave pública) |
| `GEMINI_API_KEY` | ✓ | ✓ | | **Não. Você cadastra.** |
| `NEXT_PUBLIC_URL_MVP_A` / `_B` | | | ✓ | Sim |

## Atualizar o painel com novas métricas
```bash
npm run escalabilidade
npm run metricas
git add -A && git commit -m "Atualiza métricas" && git push
```
A Vercel publica de novo sozinha a cada `push`.
