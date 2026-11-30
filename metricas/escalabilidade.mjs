// Teste de escalabilidade: quanto código foi preciso mudar em cada MVP
// para adicionar a mesma funcionalidade nova (tipo de necessidade "Voluntariado").
// A mudança está pronta no branch "experimento/novo-tipo-voluntariado".
// Uso: npm run escalabilidade
import fs from "node:fs";
import path from "node:path";
import { RAIZ, MVPS, capturar } from "../scripts/util.mjs";

const BRANCH = "experimento/novo-tipo-voluntariado";
const DESCRICAO = 'Novo tipo de necessidade "Voluntariado"';

/** Usa o branch local; se não existir, tenta o do GitHub (origin). */
function referencia(nome) {
  for (const ref of [nome, `origin/${nome}`]) {
    if (capturar(`git rev-parse --verify --quiet ${ref}`).codigo === 0) return ref;
  }
  return null;
}

capturar(`git fetch --quiet origin ${BRANCH}:${BRANCH}`); // ignora erro se não houver GitHub configurado
const base = referencia("main");
const experimento = referencia(BRANCH);
if (!base || !experimento) {
  console.error(`Branch "${BRANCH}" ou "main" não encontrado. Rode este comando dentro do repositório clonado.`);
  process.exit(1);
}

const resultado = { descricao: DESCRICAO, branch: BRANCH, geradoEm: new Date().toISOString() };
for (const mvp of MVPS) {
  const { saida } = capturar(`git diff --numstat ${base}...${experimento} -- ${mvp.pasta}`);
  const linhas = saida.trim().split("\n").filter(Boolean).map((l) => l.split("\t"));
  const trechos = capturar(`git diff -U0 ${base}...${experimento} -- ${mvp.pasta}`).saida.split("\n").filter((l) => l.startsWith("@@")).length;
  resultado[mvp.id] = {
    arquivosAlterados: linhas.length,
    trechosAlterados: trechos,
    linhasAdicionadas: linhas.reduce((t, [a]) => t + Number(a), 0),
    linhasRemovidas: linhas.reduce((t, [, r]) => t + Number(r), 0),
    arquivos: linhas.map(([, , arquivo]) => arquivo.replace(`${mvp.pasta}/src/`, "")),
  };
}

const pasta = path.join(RAIZ, "metricas", "resultados");
fs.mkdirSync(pasta, { recursive: true });
fs.writeFileSync(path.join(pasta, "escalabilidade.json"), JSON.stringify(resultado, null, 2));

console.log(`\n${DESCRICAO}\n`);
console.table(
  Object.fromEntries(
    MVPS.map((m) => [m.nome, { arquivos: resultado[m.id].arquivosAlterados, trechos: resultado[m.id].trechosAlterados, "+linhas": resultado[m.id].linhasAdicionadas, "-linhas": resultado[m.id].linhasRemovidas }]),
  ),
);
for (const m of MVPS) console.log(`${m.nome}: ${resultado[m.id].arquivos.join(", ")}`);
console.log("\nVer as mudanças linha a linha: git diff main..." + BRANCH);
console.log("Para incluir no relatório: npm run metricas");
