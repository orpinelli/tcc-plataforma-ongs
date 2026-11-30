// Testes de escalabilidade: quanto código foi preciso mudar em cada MVP
// para adicionar a MESMA funcionalidade nova. Cada experimento é marcado por
// duas tags do Git (início e fim), então o resultado pode ser repetido por qualquer pessoa.
// Uso: npm run escalabilidade
import fs from "node:fs";
import path from "node:path";
import { RAIZ, MVPS, capturar } from "../scripts/util.mjs";

const EXPERIMENTOS = [
  {
    id: "voluntariado",
    descricao: 'Novo tipo de necessidade "Voluntariado"',
    porte: "Pequeno",
    branch: "experimento/novo-tipo-voluntariado",
  },
  {
    id: "rag",
    descricao: "Assistente com IA (RAG: busca semântica + Gemini)",
    porte: "Grande",
    branch: "main",
  },
];

capturar("git fetch --quiet --tags origin"); // ignora erro se não houver GitHub configurado

const existe = (ref) => capturar(`git rev-parse --verify --quiet ${ref}`).codigo === 0;

function medir(inicio, fim, pasta) {
  const numstat = capturar(`git diff --numstat ${inicio} ${fim} -- ${pasta}`).saida.trim().split("\n").filter(Boolean).map((l) => l.split("\t"));
  const trechos = capturar(`git diff -U0 ${inicio} ${fim} -- ${pasta}`).saida.split("\n").filter((l) => l.startsWith("@@")).length;
  const arquivos = numstat.map(([, , a]) => a.replace(`${pasta}/src/`, "").replace(`${pasta}/`, ""));
  return {
    arquivosAlterados: numstat.length,
    arquivosNovos: capturar(`git diff --diff-filter=A --name-only ${inicio} ${fim} -- ${pasta}`).saida.trim().split("\n").filter(Boolean).length,
    trechosAlterados: trechos,
    linhasAdicionadas: numstat.reduce((t, [a]) => t + Number(a), 0),
    linhasRemovidas: numstat.reduce((t, [, r]) => t + Number(r), 0),
    arquivos,
  };
}

const resultado = { geradoEm: new Date().toISOString(), experimentos: [] };
for (const exp of EXPERIMENTOS) {
  const inicio = `experimentos/${exp.id}-inicio`;
  const fim = `experimentos/${exp.id}-fim`;
  if (!existe(inicio) || !existe(fim)) {
    console.warn(`Tags do experimento "${exp.id}" não encontradas (${inicio}, ${fim}). Pulando.`);
    continue;
  }
  const item = { ...exp, inicio, fim };
  for (const mvp of MVPS) item[mvp.id] = medir(inicio, fim, mvp.pasta);
  resultado.experimentos.push(item);
}

const pasta = path.join(RAIZ, "metricas", "resultados");
fs.mkdirSync(pasta, { recursive: true });
fs.writeFileSync(path.join(pasta, "escalabilidade.json"), JSON.stringify(resultado, null, 2));

for (const e of resultado.experimentos) {
  console.log(`\n${e.descricao} (porte ${e.porte.toLowerCase()})`);
  console.table(
    Object.fromEntries(
      MVPS.map((m) => [
        m.nome,
        { arquivos: e[m.id].arquivosAlterados, novos: e[m.id].arquivosNovos, trechos: e[m.id].trechosAlterados, "+linhas": e[m.id].linhasAdicionadas, "-linhas": e[m.id].linhasRemovidas },
      ]),
    ),
  );
  console.log(`Ver linha a linha: git diff ${e.inicio} ${e.fim}`);
}
console.log("\nPara incluir no relatório: npm run metricas");
