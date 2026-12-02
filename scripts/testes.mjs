// Roda os testes de unidade (Vitest) nos dois MVPs e resume o esforço de teste de cada um.
// Uso: npm run testes:unidades  ->  metricas/resultados/testes.json
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { RAIZ, MVPS } from "./util.mjs";

const resumo = { geradoEm: new Date().toISOString(), mvps: {} };
let falhou = false;
for (const mvp of MVPS) {
  const base = path.join(RAIZ, mvp.pasta);
  const relatorio = path.join(base, "coverage", "vitest.json");
  try {
    execSync(`npx vitest run --coverage --reporter=default --reporter=json --outputFile=${relatorio}`, { cwd: base, stdio: "inherit" });
  } catch {
    falhou = true;
  }
  const r = JSON.parse(fs.readFileSync(relatorio, "utf8"));
  const cobertura = JSON.parse(fs.readFileSync(path.join(base, "coverage", "coverage-summary.json"), "utf8")).total;
  const arquivos = fs.readdirSync(path.join(base, "testes")).map((f) => fs.readFileSync(path.join(base, "testes", f), "utf8"));
  resumo.mvps[mvp.id] = {
    arquivosDeTeste: arquivos.length,
    testes: r.numTotalTests,
    aprovados: r.numPassedTests,
    linhasDeTeste: arquivos.reduce((s, t) => s + t.split("\n").filter((l) => l.trim()).length, 0),
    modulosSubstituidos: arquivos.reduce((s, t) => s + (t.match(/vi\.mock\(/g) ?? []).length, 0),
    coberturaLinhasPct: cobertura.lines.pct,
  };
}
fs.writeFileSync(path.join(RAIZ, "metricas/resultados/testes.json"), JSON.stringify(resumo, null, 2) + "\n");
console.table(resumo.mvps);
if (falhou) process.exit(1);
