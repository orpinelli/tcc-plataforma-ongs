# Contexto para o Claude Code

TCC (MBA USP/Esalq): padrões de projeto no front-end. O código é o objeto do estudo, não o fim.

- `mvp-a-sem-padroes` e `mvp-b-com-padroes` devem ter SEMPRE as mesmas telas, textos e comportamento.
- Não piorar o MVP A de propósito nem "consertar" o MVP A com padrões.
- Banco compartilhado em `supabase/migrations` (Supabase). Dados de exemplo: `scripts/seed.mjs`.
- Antes de concluir mudanças: `npm run verificar`. Depois: `npm run metricas`.
- Documentação curta e objetiva, em português formal, em `docs/`. Diagramas em `docs/diagramas/arquitetura.drawio` (MCP drawio em `.mcp.json`).
- Next.js 16: ler `node_modules/next/dist/docs/` antes de usar APIs novas (`proxy.ts` substitui `middleware.ts`).
