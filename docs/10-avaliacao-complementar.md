# Avaliação complementar

Medições que completam as métricas de código e de escalabilidade. Todas gravam o resultado em `metricas/resultados/`.

| Medição | Comando | Resultado |
| --- | --- | --- |
| Qualidade pelas regras do SonarQube (SonarJS, 296 regras, com tipos) | `npm run qualidade` | `qualidade.json` |
| Testes de unidade e de componente (Vitest, com cobertura) | `npm run testes:unidades` | `testes.json` |
| Testes de ponta a ponta (Playwright, mesmos cenários nos dois MVPs) | `npm run testes:e2e` | `testes-e2e.json` |
| Assistente com 20 perguntas de resposta conhecida | `node metricas/avaliar-rag.mjs <URL do MVP A>` | `avaliacao-rag.json` |
| Teste de carga (10 a 100 usuários por MVP) | Página "Teste de carga" do painel | tabela `testes_carga` |

## Observações

- **SonarQube:** o servidor completo continua em `metricas/sonar` (precisa do Docker). O `npm run qualidade` roda as mesmas regras do analisador pelo ESLint, sem servidor. A regra `prefer-read-only-props` é informada à parte, porque cresce com o número de componentes.
- **Testes de ponta a ponta:** exigem o Supabase local com os dados de exemplo e os dois MVPs no ar (`npm run iniciar`). As URLs podem ser trocadas por `URL_MVP_A` e `URL_MVP_B`.
- **Testes de unidade:** ficam em `mvp-*/testes/`, fora de `src`, para não alterar as métricas de código. No MVP A só é possível testar pela tela, porque a lógica está dentro dos componentes; isso é um resultado, não uma falha do teste.
- **Assistente:** as perguntas estão em `metricas/avaliacao-rag/perguntas.json`. Quatro devem ser recusadas, incluindo uma ONG ainda pendente de aprovação, que não pode aparecer nas respostas. Execução de 12/12/2026: 16 de 20 perguntas respondidas; 13 de 13 com a ONG esperada como primeira fonte e 3 de 3 recusas corretas, com tempo mediano de 19,9 s. Ficaram sem avaliação as perguntas 2, 9 e 14 (tempo esgotado e alta demanda do Gemini) e a 20 (cota diária do plano gratuito, de 20 respostas, esgotada). Para completar, rodar de novo só essas quatro perguntas em outro dia.
- **Banco pausado:** o plano gratuito do Supabase pausa o projeto após dias sem uso, o que derruba os MVPs. O painel tem um cron diário (`/api/manter-ativo`) que faz uma consulta leve para evitar a pausa.
- **Experimento com desenvolvedores:** o roteiro, o questionário e o termo de consentimento estão no Apêndice A do rascunho do TCC.
