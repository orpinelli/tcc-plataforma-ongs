# Métricas

## Como gerar
```bash
npm run escalabilidade   # mede cada experimento pelos commits de início e fim
npm run verificar        # inclui o build, que permite medir o JavaScript enviado ao navegador
npm run metricas         # mede o código, a evolução por experimento e abre o relatório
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
| Escalabilidade | Linhas mudadas em arquivos que já existiam; tamanho do maior arquivo alterado | `git diff` + `git show` | Menor |
| Evolução | As métricas acima medidas no fim de cada experimento | `git archive` + `coletar.mjs` | Tendência |
| Entrega | JavaScript enviado ao navegador (KB, gzip) | Leitura de `.next/static` após o build | Menor |

## Testes de escalabilidade

A mesma funcionalidade nova é feita nos dois MVPs. Cada experimento é marcado por dois commits do Git (início e fim), registrados em `metricas/escalabilidade.mjs`:

| Experimento | Porte | Commits | Arquivos (A / B) | Linhas em arquivos existentes (A / B) | Maior arquivo tocado (A / B) |
| --- | --- | --- | ---: | ---: | ---: |
| Novo tipo de necessidade "Voluntariado" | Pequeno | `78ce92c` → `84e5e70` | 2 / 1 | 15 / 7 | 199 / 50 |
| Assistente com IA (RAG: busca semântica + Gemini) | Grande | `0115cd6` → `d70fbd9` | 9 / 19 | 15 / 61 | 198 / 85 |
| E3 Nova identidade visual, página inicial e busca | Grande | `f1dfaef` → `7a93e53` | 21 / 49 | 602 / 318 | 198 / 177 |
| E4 Simulação de doação (Pix ou cartão) | Médio | `7a93e53` → `0344cb7` | 2 / 17 | 6 / 19 | 177 / 44 |
| E5 Transparência com gráficos | Pequeno | `0344cb7` → `49f4275` | 1 / 5 | 55 / 3 | 180 / 57 |
| E6 Campanhas com prazo | Médio | `49f4275` → `4870bc5` | 4 / 11 | 49 / 14 | 226 / 57 |
| E7 Mural de novidades | Médio | `4870bc5` → `3365f4d` | 6 / 15 | 27 / 16 | 247 / 68 |
| E8 Seguir ONGs | Pequeno | `3365f4d` → `ddfc7bd` | 4 / 8 | 9 / 14 | 251 / 72 |
| E9 Sobre, contato e mapa | Médio | `ddfc7bd` → `5e24236` | 2 / 10 | 190 / 84 | 330 / 95 |
| E10 Galeria de fotos | Médio | `5e24236` → `4a4f253` | 5 / 12 | 18 / 16 | 345 / 93 |
| E11 Logo das ONGs | Pequeno | `a673610` → `1eace42` | 5 / 12 | 75 / 74 | 355 / 107 |
| E12 Busca por localidade | Médio | `a29396f` → `6a7a679` | 2 / 9 | 117 / 99 | 219 / 109 |

Leitura:
- O MVP B cria **mais arquivos** por funcionalidade (cada camada no seu lugar), com número de linhas parecido.
- O MVP A muda **mais linhas em arquivos que já existiam** e sempre volta aos mesmos arquivos: a página da ONG passou de 177 para 355 linhas entre E4 e E11. No B, o maior arquivo tocado não passou de 109 linhas.
- Em resumo: no B, acrescentar é mais trabalho de organização; no A, cada acréscimo aumenta o risco de quebrar o que já funcionava.

O "Voluntariado" fica no branch `experimento/novo-tipo-voluntariado`; o RAG está no `main`; E3 a E10 foram feitos no branch `evolucao/v2` e E11 e E12 no `evolucao/v3`. Para os commits continuarem válidos, integre esse branch com **merge commit** (não use "squash").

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
