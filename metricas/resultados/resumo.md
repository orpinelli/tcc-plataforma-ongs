# Resumo das métricas

Gerado em 30/11/2026, 00:43:11. Comando: `npm run metricas`.

| Grupo | Métrica | MVP A (sem padrões) | MVP B (com padrões) | Melhor |
| --- | --- | ---: | ---: | :---: |
| Tamanho | Arquivos de código | 21 | 85 | — |
| Tamanho | Linhas de código | 1.298 | 1.600 | — |
| Tamanho | Média de linhas por arquivo | 61,8 | 18,8 | B |
| Tamanho | Maior arquivo (linhas) | 183 | 67 | B |
| Tamanho | Arquivos com mais de 150 linhas | 1 | 0 | B |
| Complexidade | Complexidade ciclomática média | 2,56 | 1,71 | B |
| Complexidade | Complexidade ciclomática máxima | 14 | 13 | B |
| Complexidade | Complexidade cognitiva máxima | 13 | 4 | B |
| Complexidade | Funções com complexidade cognitiva acima de 15 | 0 | 0 | — |
| Duplicação | Código duplicado (%) | 12,03% | 0,56% | B |
| Duplicação | Blocos duplicados | 17 | 1 | B |
| Acoplamento | Média de dependências internas por arquivo | 1,05 | 2,44 | — |
| Acoplamento | Dependências circulares | 0 | 0 | — |
| Acoplamento | Arquivos que acessam o banco diretamente | 15 | 6 | B |
| Reuso | Componentes usados em 2 ou mais arquivos | 0 | 17 | B |
| Reuso | Uso do arquivo mais reutilizado | 9 | 10 | B |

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
