# Do projeto para o TCC

Lembrete das regras do MBA: trabalho aplicado, até 30 páginas, sem primeira pessoa, Introdução com até 2 páginas e Material e Métodos que permita repetir o estudo.

## O que vai em cada capítulo

| Capítulo | Use daqui |
| --- | --- |
| **Introdução** | Problema (ONGs com pouca visibilidade e transparência), padrões de projeto como solução de engenharia, objetivo no último parágrafo |
| **Material e Métodos** | Pilha e versões (abaixo), os dois MVPs, `docs/01-padroes.md`, métricas de `docs/03-metricas.md`, figura 6 do draw.io (método) |
| **Resultados e Discussão** | Tabela de `metricas/resultados/resumo.md`, gráficos do `relatorio.html`, teste de escalabilidade, custo (mais arquivos/linhas no MVP B) |
| **Conclusão** | Responder à pergunta do estudo em um parágrafo |

## Figuras prontas (draw.io)
Arquivo `docs/diagramas/arquitetura.drawio`, uma página por figura:

1. Visão geral da plataforma
2. Estrutura do MVP A
3. Camadas e padrões do MVP B
4. Modelo de dados
5. Fluxo principal
6. Método de comparação

Para exportar: abra no draw.io › **Arquivo › Exportar como › PNG** (marque "Todas as páginas" se quiser todas).

## Pilha e versões (para Material e Métodos)
| Item | Versão |
| --- | --- |
| Next.js | 16.4 |
| React | 19.3 |
| TypeScript | 5 |
| Tailwind CSS | 4.3 |
| Supabase (supabase-js / CLI) | 2 / 3.4 |
| Zod (só no MVP B) | 4.6 |
| ESLint / eslint-plugin-sonarjs | 9.39 / 4.2 |
| jscpd | 5.4 |

## Texto-base para Material e Métodos (ajuste à sua escrita)

> Foram desenvolvidas duas versões de uma plataforma web para organizações do terceiro setor, com os mesmos requisitos, as mesmas telas e o mesmo banco de dados. A primeira versão (MVP A) seguiu uma implementação direta, sem a aplicação deliberada de padrões de projeto. A segunda (MVP B) aplicou organização por funcionalidade, Atomic Design, Container/Presentational, Repository, Custom Hooks, Provider e Strategy, além de validação por schema. As versões foram comparadas por métricas estáticas de código (tamanho, complexidade ciclomática e cognitiva, duplicação, acoplamento e reuso) e por um teste de escalabilidade, no qual a mesma funcionalidade nova foi adicionada às duas versões e as alterações foram medidas pelo histórico do Git. Todos os procedimentos podem ser repetidos com os comandos `npm run metricas` e `npm run escalabilidade`.

## Limitações para citar
- Aplicação de pequeno porte e um único teste de escalabilidade.
- As duas versões foram escritas pelo mesmo autor, o que pode influenciar o resultado.
- As métricas estáticas não medem desempenho nem usabilidade.
