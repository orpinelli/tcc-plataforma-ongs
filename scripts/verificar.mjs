// Verifica os dois MVPs: tipos (TypeScript), padrão de código (ESLint) e build de produção.
// Uso: npm run verificar        (tudo)
//      npm run verificar -- rapido   (sem o build)
import { MVPS, capturar } from "./util.mjs";

const rapido = process.argv.includes("rapido");
const etapas = [
  { nome: "TypeScript", cmd: "npx tsc --noEmit" },
  { nome: "ESLint", cmd: "npx eslint" },
  ...(rapido ? [] : [{ nome: "Build", cmd: "npx next build" }]),
];

const tabela = {};
let falhou = false;
for (const mvp of MVPS) {
  tabela[mvp.nome] = {};
  for (const etapa of etapas) {
    process.stdout.write(`${mvp.nome} › ${etapa.nome}... `);
    const { codigo, saida } = capturar(etapa.cmd, { cwd: `${process.cwd()}/${mvp.pasta}` });
    const ok = codigo === 0;
    console.log(ok ? "ok" : "FALHOU");
    if (!ok) {
      falhou = true;
      console.log(saida.split("\n").slice(-30).join("\n"));
    }
    tabela[mvp.nome][etapa.nome] = ok ? "ok" : "FALHOU";
  }
}
console.log();
console.table(tabela);
process.exit(falhou ? 1 : 0);
