# Métricas

## Como gerar
```bash
npm run escalabilidade   # compara o branch do experimento com o main
npm run metricas         # mede o código e abre o relatório
```
Resultados em `metricas/resultados/`:

| Arquivo | Uso |
| --- | --- |
| `relatorio.html` | Relatório visual (abre no navegador) |
| `resumo.md` | Tabela pronta para colar no TCC |
| `metricas.json` | Dados brutos |
| `escalabilidade.json` | Dados do teste de escalabilidade |

## O que cada métrica mede

| Grupo | Métrica | Ferramenta | Melhor |
| --- | --- | --- | --- |
| Tamanho | Arquivos, linhas, média por arquivo, maior arquivo | Script próprio (`coletar.mjs`) | Arquivos menores |
| Complexidade | Ciclomática (caminhos por função) | ESLint, regra `complexity` | Menor |
| Complexidade | Cognitiva (dificuldade de leitura) | `eslint-plugin-sonarjs` | Menor |
| Duplicação | % de linhas duplicadas e blocos | `jscpd` (mín. 40 tokens) | Menor |
| Acoplamento | Dependências por arquivo, ciclos | Grafo de imports (script próprio) | Sem ciclos |
| Acoplamento | Arquivos que acessam o banco direto | Busca por `.from("tabela")` e `supabase.auth` | Menor |
| Reuso | Componentes usados em 2+ arquivos | Grafo de imports | Maior |
| Escalabilidade | Arquivos, trechos e linhas alterados | `git diff` | Menor |

## Testes de escalabilidade

A mesma funcionalidade nova é feita nos dois MVPs. Cada experimento é marcado por dois commits do Git (início e fim), registrados em `metricas/escalabilidade.mjs`:

| Experimento | Porte | Commits | Arquivos (A / B) | Trechos (A / B) |
| --- | --- | --- | ---: | ---: |
| Novo tipo "Voluntariado" | Pequeno | `78ce92c` → `84e5e70` | 2 / 1 | 6 / 1 |
| Assistente com IA (RAG) | Grande | `0115cd6` → `d70fbd9` | 9 / 19 | 14 / 44 |

Leitura: os padrões reduzem o trabalho para **alterar** o que existe, mas aumentam o trabalho para **acrescentar** uma funcionalidade grande (o MVP B cria uma camada nova inteira).

O "Voluntariado" fica no branch `experimento/novo-tipo-voluntariado` (o RAG já está no `main`).

Para ver funcionando:
```bash
git checkout experimento/novo-tipo-voluntariado
npm run supabase:resetar   # aplica a migração nova e recria os dados
npm run dev
git checkout main          # volta ao normal
```

## Como ler (sem exagerar)

- O MVP B tem **mais arquivos e mais linhas**. É o custo dos padrões: o código fica dividido em partes pequenas.
- Os ganhos aparecem em **duplicação, complexidade, acesso ao banco, reuso e escalabilidade**.
- A aplicação é pequena; em sistemas maiores a diferença tende a crescer, mas isso é hipótese, não resultado.

## SonarQube (opcional, confirmação externa)
1. `npm run sonar:iniciar` e abra http://localhost:9000 (login `admin` / `admin`).
2. Crie um token em **My Account › Security**.
3. Adicione `SONAR_TOKEN=seu-token` no `.env` da raiz.
4. `npm run sonar:analisar` e compare os projetos `tcc-mvp-a-sem-padroes` e `tcc-mvp-b-com-padroes`.
