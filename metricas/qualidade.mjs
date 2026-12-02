// Qualidade de código com as regras do SonarQube para JavaScript/TypeScript (SonarJS).
// O SonarQube completo (metricas/sonar) precisa do Docker; este script roda as mesmas
// regras do analisador SonarJS pelo ESLint, com informação de tipos, sem servidor.
// Uso: npm run qualidade  ->  metricas/resultados/qualidade.json
import fs from "node:fs";
import path from "node:path";
import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import sonarjs from "eslint-plugin-sonarjs";
import { RAIZ, MVPS } from "../scripts/util.mjs";

const IGNORAR = ["**/monitoramento/**", "**/MaosPontilhadas.tsx"];
const resultado = { geradoEm: new Date().toISOString(), regrasAtivas: 0, mvps: {} };

for (const mvp of MVPS) {
  const base = path.join(RAIZ, mvp.pasta);
  const recomendadas = sonarjs.configs.recommended.rules;
  resultado.regrasAtivas = Object.keys(recomendadas).length;
  const eslint = new ESLint({
    cwd: base,
    overrideConfigFile: true,
    overrideConfig: [
      { ignores: IGNORAR },
      {
        files: ["**/*.{ts,tsx}"],
        languageOptions: {
          parser: tseslint.parser,
          parserOptions: { ecmaFeatures: { jsx: true }, projectService: true, tsconfigRootDir: base },
        },
        plugins: { sonarjs },
        rules: recomendadas,
      },
    ],
  });
  const arquivos = await eslint.lintFiles(["src/**/*.{ts,tsx}"]);

  let linhas = 0;
  const porRegra = {};
  const porArquivo = [];
  const tipos = { problema: 0, sugestao: 0 };
  for (const a of arquivos) {
    linhas += fs.readFileSync(a.filePath, "utf8").split("\n").filter((l) => l.trim()).length;
    const msgs = a.messages.filter((m) => m.ruleId?.startsWith("sonarjs/"));
    if (msgs.length) porArquivo.push({ caminho: path.relative(base, a.filePath).split(path.sep).join("/"), ocorrencias: msgs.length });
    for (const m of msgs) {
      const regra = m.ruleId.replace("sonarjs/", "");
      porRegra[regra] = (porRegra[regra] ?? 0) + 1;
      const tipo = sonarjs.rules[regra]?.meta?.type === "problem" ? "problema" : "sugestao";
      tipos[tipo] += 1;
    }
  }
  const total = tipos.problema + tipos.sugestao;
  resultado.mvps[mvp.id] = {
    arquivos: arquivos.length,
    linhasDeCodigo: linhas,
    ocorrencias: total,
    ocorrenciasPorMilLinhas: Math.round((total / linhas) * 10000) / 10,
    // "prefer-read-only-props" só pede `Readonly<Props>` e cresce com o número de componentes;
    // separada para não confundir estilo de tipagem com defeito.
    ocorrenciasSemReadonlyProps: total - (porRegra["prefer-read-only-props"] ?? 0),
    tipos,
    porRegra: Object.fromEntries(Object.entries(porRegra).sort((x, y) => y[1] - x[1])),
    arquivosComOcorrencias: porArquivo.sort((x, y) => y.ocorrencias - x.ocorrencias),
  };
}

const destino = path.join(RAIZ, "metricas/resultados/qualidade.json");
fs.writeFileSync(destino, JSON.stringify(resultado, null, 2) + "\n");
console.table(
  Object.fromEntries(
    Object.entries(resultado.mvps).map(([id, m]) => [
      id,
      { linhas: m.linhasDeCodigo, ocorrencias: m.ocorrencias, "por mil linhas": m.ocorrenciasPorMilLinhas, "sem readonly-props": m.ocorrenciasSemReadonlyProps, problemas: m.tipos.problema },
    ]),
  ),
);
console.log(`Regras SonarJS ativas: ${resultado.regrasAtivas}. Detalhes em metricas/resultados/qualidade.json`);
