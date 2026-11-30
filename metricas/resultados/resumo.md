# Resumo das métricas

Gerado em 30/11/2026, 07:58:17. Comando: `npm run metricas`.

| Grupo | Métrica | MVP A (sem padrões) | MVP B (com padrões) | Melhor |
| --- | --- | ---: | ---: | :---: |
| Tamanho | Arquivos de código | 24 | 95 | — |
| Tamanho | Linhas de código | 1.538 | 1.835 | — |
| Tamanho | Média de linhas por arquivo | 64,1 | 19,3 | B |
| Tamanho | Maior arquivo (linhas) | 187 | 71 | B |
| Tamanho | Arquivos com mais de 150 linhas | 2 | 0 | B |
| Complexidade | Complexidade ciclomática média | 2,83 | 1,77 | B |
| Complexidade | Complexidade ciclomática máxima | 20 | 13 | B |
| Complexidade | Complexidade cognitiva máxima | 21 | 5 | B |
| Complexidade | Funções com complexidade cognitiva acima de 15 | 1 | 0 | B |
| Duplicação | Código duplicado (%) | 10,21% | 0,78% | B |
| Duplicação | Blocos duplicados | 17 | 2 | B |
| Acoplamento | Média de dependências internas por arquivo | 1,04 | 2,55 | — |
| Acoplamento | Dependências circulares | 0 | 0 | — |
| Acoplamento | Arquivos que acessam o banco diretamente | 17 | 7 | B |
| Reuso | Componentes usados em 2 ou mais arquivos | 0 | 17 | B |
| Reuso | Uso do arquivo mais reutilizado | 11 | 12 | B |

## Escalabilidade: Novo tipo de necessidade "Voluntariado" (porte pequeno)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 2 | 1 | B |
| Arquivos novos | 0 | 0 | — |
| Trechos de código alterados | 6 | 1 | B |
| Linhas adicionadas | 12 | 7 | B |
| Linhas removidas | 3 | 0 | B |

Arquivos alterados no MVP A: `app/[slug]/page.tsx`, `app/painel/necessidades/GerenciarNecessidades.tsx`

Arquivos alterados no MVP B: `features/necessidades/tipos.ts`

## Escalabilidade: Assistente com IA (RAG: busca semântica + Gemini) (porte grande)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 9 | 19 | A |
| Arquivos novos | 3 | 10 | — |
| Trechos de código alterados | 14 | 44 | A |
| Linhas adicionadas | 260 | 293 | A |
| Linhas removidas | 0 | 17 | A |

Arquivos alterados no MVP A: `package.json`, `app/Assistente.tsx`, `app/admin/BotoesStatus.tsx`, `app/api/assistente/indexar/route.ts`, `app/api/assistente/route.ts`, `app/page.tsx`, `app/painel/FormEntidade.tsx`, `app/painel/necessidades/GerenciarNecessidades.tsx`, `app/painel/prestacao-contas/GerenciarPrestacoes.tsx`

Arquivos alterados no MVP B: `package.json`, `app/page.tsx`, `features/admin/actions.ts`, `features/assistente/actions.ts`, `features/assistente/components/Assistente.tsx`, `features/assistente/components/RespostaAssistente.tsx`, `features/assistente/documentos.ts`, `features/assistente/indexador.ts`, `features/assistente/modelo.ts`, `features/assistente/prompt.ts`, `features/assistente/repositorio.ts`, `features/assistente/schemas.ts`, `features/entidades/actions.ts`, `features/entidades/repositorio.ts`, `features/necessidades/actions.ts`, `features/necessidades/tipos.ts`, `features/prestacao-contas/actions.ts`, `hooks/useAcaoFormulario.ts`, `lib/ia/gemini.ts`
