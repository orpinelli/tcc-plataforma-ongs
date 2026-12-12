# Versão 3: mais ONGs, logos e busca por localidade

| Exp. | Funcionalidade | Onde aparece |
| --- | --- | --- |
| E11 | Logo da ONG (envio em **Dados da entidade**; sem logo, mostra as iniciais) | Busca, página inicial e página da ONG |
| E12 | Busca por localidade: estado, cidade, atalhos com o número de ONGs por estado e **Perto de mim** (distância em km) | `/entidades` |

## Dados de exemplo (substituídos em 12/12/2026)
> Os dados fictícios desta versão foram trocados pelos dados reais de dois clubes de serviço: veja [11-clubes-de-servico.md](11-clubes-de-servico.md). O texto abaixo registra como era.

- 20 ONGs novas em 15 estados (`scripts/dados/ongs-extras.mjs`), com necessidades, prestação de contas, campanhas e novidades. Duas ficam pendentes, para testar a aprovação.
- Logos simples (iniciais sobre a cor da causa) gerados por `python3 scripts/gerar-logos.py` em `public/logos/` de cada MVP.
- Local: `npm run seed`. Nuvem: rode `supabase/seed-ongs-extras.sql` no SQL Editor (gerado por `node scripts/gerar-seed-extras.mjs`).

## Banco
Migração `20261211000000_logo.sql`: coluna `logo_url` e bucket `logos` (até 1 MB), onde só o dono da ONG envia arquivos.

## Diferença de arquitetura
- **A:** filtros, cálculo de distância e geolocalização ficam no mesmo componente da lista.
- **B:** cálculo em `lib/geo.ts`, geolocalização no hook `useLocalizacaoUsuario`, regras de filtro em `useFiltroEntidades` e a interface em `FiltroLocalidade`.

## E13 · Atalhos do administrador
Logado como administrador, aparece no canto inferior esquerdo uma barra com links para o outro MVP e para o painel do TCC. Os endereços podem ser trocados pelas variáveis `NEXT_PUBLIC_URL_MVP_A`, `NEXT_PUBLIC_URL_MVP_B` e `NEXT_PUBLIC_URL_PAINEL`.
