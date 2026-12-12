# Contexto para o Claude Code

TCC (MBA USP/Esalq): padrões de projeto no front-end. O código é o objeto do estudo, não o fim.

- `mvp-a-sem-padroes` e `mvp-b-com-padroes` devem ter SEMPRE as mesmas telas, textos e comportamento.
- Não piorar o MVP A de propósito nem "consertar" o MVP A com padrões.
- Banco compartilhado em `supabase/migrations` (Supabase). Dados reais e públicos de dois clubes de serviço em `scripts/dados/clubes.mjs` (fontes em `docs/11-clubes-de-servico.md`); seed: `scripts/seed.mjs`. Nunca inventar dados de organizações reais nem publicar senhas das contas.
- Antes de concluir mudanças: `npm run verificar`. Depois: `npm run metricas`.
- Documentação curta e objetiva, em português formal, em `docs/`. Diagramas em `docs/diagramas/arquitetura.drawio` (MCP drawio em `.mcp.json`).
- Next.js 16: ler `node_modules/next/dist/docs/` antes de usar APIs novas (`proxy.ts` substitui `middleware.ts`).

## Regras do Business Case

Antes de escrever ou alterar o texto do TCC, os slides ou as métricas que entram no trabalho, ler `docs/regras/regras-business-case.md`. Regras que não podem ser quebradas:

- Mesmo trabalho em todas as etapas, sempre no template institucional da etapa.
- Dados reais e medidos; projeção nunca apresentada como resultado obtido.
- Título com até 15 palavras; não muda na versão revisada.
- Até 30 páginas, incluindo apêndices.
- Sumário Executivo: parágrafo único, até 250 palavras, pretérito perfeito, sem citações.
- Introdução: até 2 páginas, sem subtópicos, tabelas ou figuras; objetivo único e mensurável no último parágrafo.
- Sem seção de fundamentação teórica; citações só indiretas; referências no padrão do MBA (não ABNT).
- Sem quadros; tabelas sem negrito e sem cores; gráficos feitos no Excel, sem título nem grade.
- Considerações Finais sem citações, tabelas ou figuras.
- FDE em PDF em toda entrega escrita.
- Slides no template oficial e fiéis ao Business Case entregue.
