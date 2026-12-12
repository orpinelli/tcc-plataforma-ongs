# Avaliação complementar

Medições que completam as métricas de código e de escalabilidade. Todas gravam o resultado em `metricas/resultados/`.

| Medição | Comando | Resultado |
| --- | --- | --- |
| Qualidade pelas regras do SonarQube (SonarJS, 296 regras, com tipos) | `npm run qualidade` | `qualidade.json` |
| Testes de unidade e de componente (Vitest, com cobertura) | `npm run testes:unidades` | `testes.json` |
| Testes de ponta a ponta (Playwright, mesmos cenários nos dois MVPs) | `npm run testes:e2e` | `testes-e2e.json` |
| Assistente com 20 perguntas de resposta conhecida | `node metricas/avaliar-rag.mjs <URL do MVP A>` | `avaliacao-rag.json` |
| Teste de carga (10 a 100 usuários por MVP) | Página "Teste de carga" do painel | tabela `testes_carga` e `carga.json` |

## Observações

- **SonarQube:** o servidor completo continua em `metricas/sonar` (precisa do Docker). O `npm run qualidade` roda as mesmas regras do analisador pelo ESLint, sem servidor. A regra `prefer-read-only-props` é informada à parte, porque cresce com o número de componentes.
- **Testes de ponta a ponta:** exigem o Supabase com os clubes cadastrados e os dois MVPs no ar (`npm run iniciar`). Como os clubes não publicam necessidades, os testes criam e apagam uma entidade temporária. As URLs podem ser trocadas por `URL_MVP_A` e `URL_MVP_B`.
- **Testes de unidade:** ficam em `mvp-*/testes/`, fora de `src`, para não alterar as métricas de código. No MVP A só é possível testar pela tela, porque a lógica está dentro dos componentes; isso é um resultado, não uma falha do teste.
- **Assistente:** as perguntas estão em `metricas/avaliacao-rag/perguntas.json`: 16 sobre os dois clubes, com o fato que a resposta deve trazer (`contem`), e quatro fora do escopo, que devem ser recusadas. A avaliação com os dados dos clubes está programada para 13/12/2026, quando a cota do Gemini é renovada; antes, os dados precisam ser reindexados com o administrador logado. A execução anterior (12/12/2026, com 24 ONGs fictícias) teve 16 de 20 perguntas respondidas, 13 de 13 com a ONG esperada como primeira fonte e 3 de 3 recusas corretas.
- **Teste de carga (12/12/2026, dados dos clubes):** três rodadas de 15 s por configuração, MVPs na Vercel; medianas em `metricas/resultados/carga.json`. Percentil 95 do A e do B: 1.007 e 405 ms (10 usuários), 1.035 e 444 ms (50) e 1.114 e 511 ms (100), sem erros. Dois testes de 50 usuários que rodaram ao mesmo tempo foram descartados e repetidos.
- **Banco pausado:** o plano gratuito do Supabase pausa o projeto após dias sem uso, o que derruba os MVPs. O painel tem um cron diário (`/api/manter-ativo`) que faz uma consulta leve para evitar a pausa.
- **Experimento com desenvolvedores:** o roteiro, o questionário e o termo de consentimento estão no Apêndice A do rascunho do TCC.
