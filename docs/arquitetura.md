# Arquitetura

Versão editável e completa (6 figuras): `docs/diagramas/arquitetura.drawio`.
Abra no VS Code (extensão **Draw.io Integration**) ou em https://app.diagrams.net.
Com o Claude Code, o servidor MCP do draw.io já está configurado em `.mcp.json`.

## Visão geral
```mermaid
flowchart LR
  V[Visitante] --> N[Navegador]
  E[Entidade] --> N
  ADM[Administrador] --> N
  N --> A["MVP A<br/>sem padrões :3001"]
  N --> B["MVP B<br/>com padrões :3002"]
  A --> S[("Supabase<br/>Auth + API + PostgreSQL/RLS")]
  B --> S
```

## MVP A — tudo na página
```mermaid
flowchart TB
  P["src/app/* (páginas)<br/>consulta + validação + formatação + tela"] --> L[lib/supabase] --> S[(Supabase)]
```

## MVP B — camadas
```mermaid
flowchart TB
  R["app/ — rotas finas"] --> C["features/*/containers — buscam dados"]
  C --> UI["components (Atomic Design) + features/*/components"]
  UI --> H["hooks + providers"]
  H --> AC["features/*/actions — Server Actions"]
  AC --> Z["schemas (Zod) + tipos (Strategy)"]
  Z --> RP["features/*/repositorio — Repository"]
  C --> RP
  RP --> L[lib/supabase] --> S[(Supabase)]
  AC --> IA["lib/ia/gemini — Adapter"] --> G[(Gemini)]
```

Versão animada: painel do TCC, página **Arquitetura**.

## Modelo de dados
```mermaid
erDiagram
  perfis ||--o| entidades : "gerencia"
  entidades ||--o{ necessidades : "divulga"
  entidades ||--o{ prestacoes_contas : "presta contas"
```
