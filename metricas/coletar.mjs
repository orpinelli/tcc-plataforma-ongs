// Coleta as métricas de código dos dois MVPs e gera o relatório comparativo.
// Uso: npm run metricas
// Saída: metricas/resultados/ (relatorio.html, resumo.md, metricas.json)
import fs from "node:fs";
import path from "node:path";
import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import sonarjs from "eslint-plugin-sonarjs";
import { RAIZ, MVPS, capturar, abrirNoNavegador } from "../scripts/util.mjs";
import { gerarHtml, gerarMarkdown } from "./relatorio.mjs";

const PASTA_RESULTADOS = path.join(RAIZ, "metricas", "resultados");
const LIMITE_ARQUIVO_GRANDE = 150; // linhas
const LIMITE_COGNITIVA = 15; // padrão do SonarQube
// Instrumentação do painel (idêntica nos dois MVPs) não entra nas métricas.
// Fora da medição: instrumentação do TCC e a animação da página inicial (código idêntico nos dois MVPs).
const IGNORADOS = /([\\/]monitoramento[\\/])|MaosPontilhadas\.tsx$/;

// ---------- utilidades ----------
function listarArquivos(pasta) {
  return fs.readdirSync(pasta, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && /\.(ts|tsx)$/.test(e.name) && !e.name.endsWith(".d.ts"))
    .map((e) => path.join(e.parentPath, e.name))
    .filter((a) => !IGNORADOS.test(a));
}

/** Linhas de código: ignora linhas em branco e comentários. */
function contarLinhas(codigo) {
  let emComentario = false;
  let total = 0;
  for (const bruta of codigo.split(/\r?\n/)) {
    const linha = bruta.trim();
    if (emComentario) {
      if (linha.includes("*/")) emComentario = false;
      continue;
    }
    if (!linha || linha.startsWith("//")) continue;
    if (linha.startsWith("/*")) {
      if (!linha.includes("*/")) emComentario = true;
      continue;
    }
    total++;
  }
  return total;
}

const media = (v) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0);
const arred = (n, casas = 2) => Math.round(n * 10 ** casas) / 10 ** casas;

// ---------- 1. Tamanho ----------
function medirTamanho(arquivos, src) {
  const linhas = arquivos.map((a) => ({ arquivo: path.relative(src, a), linhas: contarLinhas(fs.readFileSync(a, "utf8")) }));
  const maior = linhas.reduce((m, l) => (l.linhas > m.linhas ? l : m), { linhas: 0 });
  return {
    arquivos: arquivos.length,
    linhasCodigo: linhas.reduce((t, l) => t + l.linhas, 0),
    mediaLinhasArquivo: arred(media(linhas.map((l) => l.linhas)), 1),
    maiorArquivo: maior.linhas,
    maiorArquivoNome: maior.arquivo,
    arquivosGrandes: linhas.filter((l) => l.linhas > LIMITE_ARQUIVO_GRANDE).length,
    listaArquivos: linhas.map((l) => ({ caminho: l.arquivo.split(path.sep).join("/"), linhas: l.linhas })),
  };
}

// ---------- 2. Complexidade (ESLint) ----------
async function medirComplexidade(src) {
  const eslint = new ESLint({
    cwd: RAIZ,
    overrideConfigFile: true,
    overrideConfig: [
      { ignores: ["**/monitoramento/**", "**/MaosPontilhadas.tsx"] },
      {
        files: ["**/*.{ts,tsx}"],
        languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
        plugins: { sonarjs },
        // Limite 0 = o ESLint informa o valor de TODAS as funções.
        rules: { complexity: ["warn", 0], "sonarjs/cognitive-complexity": ["warn", 0] },
      },
    ],
  });
  const resultados = await eslint.lintFiles([path.join(src, "**/*.{ts,tsx}")]);
  const ciclomatica = [];
  const cognitiva = [];
  for (const r of resultados) {
    for (const m of r.messages) {
      const c = m.message.match(/complexity of (\d+)/);
      if (m.ruleId === "complexity" && c) ciclomatica.push(Number(c[1]));
      const g = m.message.match(/Complexity from (\d+)/);
      if (m.ruleId === "sonarjs/cognitive-complexity" && g) cognitiva.push(Number(g[1]));
    }
  }
  return {
    funcoes: ciclomatica.length,
    ciclomaticaMedia: arred(media(ciclomatica)),
    ciclomaticaMaxima: Math.max(0, ...ciclomatica),
    cognitivaMaxima: Math.max(0, ...cognitiva),
    funcoesCognitivaAlta: cognitiva.filter((v) => v > LIMITE_COGNITIVA).length,
  };
}

// ---------- 3. Duplicação (jscpd) ----------
function medirDuplicacao(src, id) {
  const saida = path.join(PASTA_RESULTADOS, "tmp", `jscpd-${id}`);
  fs.rmSync(saida, { recursive: true, force: true });
  capturar(`npx jscpd "${src}" --reporters json --output "${saida}" --min-tokens 40 --format "typescript,tsx" --ignore "**/monitoramento/**,**/MaosPontilhadas.tsx" --silent`);
  const arquivo = path.join(saida, "jscpd-report.json");
  if (!fs.existsSync(arquivo)) throw new Error("jscpd não gerou o relatório em " + saida);
  const { total } = JSON.parse(fs.readFileSync(arquivo, "utf8")).statistics;
  return { percentualDuplicado: arred(total.percentage), blocosDuplicados: total.clones, linhasDuplicadas: total.duplicatedLines };
}

// ---------- 4. Acoplamento e reuso (grafo de imports) ----------
function resolverImport(origem, alvo, src) {
  let base;
  if (alvo.startsWith("@/")) base = path.join(src, alvo.slice(2));
  else if (alvo.startsWith(".")) base = path.resolve(path.dirname(origem), alvo);
  else return null; // pacote externo
  for (const sufixo of ["", ".ts", ".tsx", "/index.ts", "/index.tsx"]) {
    const candidato = base + sufixo;
    if (fs.existsSync(candidato) && fs.statSync(candidato).isFile()) return candidato;
  }
  return null;
}

const ehBarril = (a) => /[\\/]index\.tsx?$/.test(a);

/** Nomes exportados por um arquivo (export function/const/type/class X). */
function nomesExportados(arquivo) {
  const codigo = fs.readFileSync(arquivo, "utf8");
  return [...codigo.matchAll(/export\s+(?:async\s+)?(?:function|const|type|class|interface)\s+(\w+)/g)].map((m) => m[1]);
}

/** Para um index.ts (barril), mapeia cada nome exportado para o arquivo de origem. */
function mapaBarril(barril, src) {
  const mapa = new Map();
  for (const m of fs.readFileSync(barril, "utf8").matchAll(/export\s+\*\s+from\s+["']([^"']+)["']/g)) {
    const origem = resolverImport(barril, m[1], src);
    if (origem) nomesExportados(origem).forEach((n) => mapa.set(n, origem));
  }
  return mapa;
}

/** Dependências internas de um arquivo; imports de barril apontam para o arquivo real. */
function dependencias(arquivo, src) {
  const codigo = fs.readFileSync(arquivo, "utf8");
  const deps = new Set();
  for (const m of codigo.matchAll(/(?:import|export)\s+(type\s+)?([^;]*?)\s*from\s+["']([^"']+)["']/g)) {
    const destino = resolverImport(arquivo, m[3], src);
    if (!destino) continue;
    if (ehBarril(destino) && !ehBarril(arquivo)) {
      const mapa = mapaBarril(destino, src);
      const nomes = (m[2].match(/\{([^}]*)\}/)?.[1] ?? "").split(",").map((n) => n.replace(/^type\s+/, "").split(" as ")[0].trim()).filter(Boolean);
      nomes.forEach((n) => mapa.get(n) && deps.add(mapa.get(n)));
    } else deps.add(destino);
  }
  return deps;
}

function medirAcoplamento(arquivos, src) {
  const grafo = new Map();
  let acessamBanco = 0;
  const reais = arquivos.filter((a) => !ehBarril(a));
  const banco = new Set();
  const cliente = new Set();
  for (const arquivo of reais) {
    const codigo = fs.readFileSync(arquivo, "utf8");
    // Acesso direto ao banco: arquivo (fora de lib/supabase) que chama .from("tabela") ou supabase.auth.
    const ehClienteSupabase = /lib[\\/]supabase[\\/]/.test(arquivo) || /[\\/]proxy\.ts$/.test(arquivo);
    if (!ehClienteSupabase && /\.from\(["']\w+["']\)|supabase\.auth\./.test(codigo)) {
      acessamBanco++;
      banco.add(arquivo);
    }
    if (/^\s*["']use client["']/.test(codigo)) cliente.add(arquivo);
    grafo.set(arquivo, dependencias(arquivo, src));
  }

  const usadoPor = new Map(reais.map((a) => [a, 0]));
  for (const deps of grafo.values()) for (const d of deps) usadoPor.set(d, (usadoPor.get(d) ?? 0) + 1);
  const fanOut = [...grafo.values()].map((d) => d.size);
  const componentes = reais.filter((a) => a.endsWith(".tsx") && !/[\\/]app[\\/]/.test(a));
  const reutilizados = componentes.filter((a) => usadoPor.get(a) >= 2);

  // Dependências circulares (busca em profundidade)
  let ciclos = 0;
  const estado = new Map();
  const visitar = (n) => {
    estado.set(n, 1);
    for (const d of grafo.get(n) ?? []) {
      if (estado.get(d) === 1) ciclos++;
      else if (!estado.has(d)) visitar(d);
    }
    estado.set(n, 2);
  };
  reais.forEach((a) => !estado.has(a) && visitar(a));

  const maisUsado = reais.reduce((m, a) => (usadoPor.get(a) > usadoPor.get(m) ? a : m), reais[0]);
  return {
    mediaDependencias: arred(media(fanOut)),
    maiorDependencias: Math.max(0, ...fanOut),
    dependenciasCirculares: ciclos,
    arquivosAcessamBanco: acessamBanco,
    componentesReutilizados: reutilizados.length,
    maiorReuso: usadoPor.get(maisUsado) ?? 0,
    maiorReusoNome: path.relative(src, maisUsado),
    // Detalhe por arquivo, usado na página "Arquitetura" do painel.
    detalhesArquivos: reais.map((a) => ({
      caminho: path.relative(src, a).split(path.sep).join("/"),
      dependencias: grafo.get(a)?.size ?? 0,
      usadoPor: usadoPor.get(a) ?? 0,
      acessaBanco: banco.has(a),
      cliente: cliente.has(a),
    })),
  };
}

// ---------- 5. Evolução: as mesmas métricas medidas no fim de cada experimento ----------
async function medirSrc(src, id) {
  const arquivos = listarArquivos(src);
  return { ...medirTamanho(arquivos, src), ...(await medirComplexidade(src)), ...medirDuplicacao(src, id), ...medirAcoplamento(arquivos, src) };
}

const CAMPOS_EVOLUCAO = ["arquivos", "linhasCodigo", "mediaLinhasArquivo", "maiorArquivo", "ciclomaticaMaxima", "cognitivaMaxima", "percentualDuplicado", "arquivosAcessamBanco", "componentesReutilizados"];

/** Extrai cada commit (git archive) para uma pasta temporária e mede os dois MVPs. */
async function medirEvolucao(experimentos) {
  const sequencia = experimentos.filter((e) => e.branch.startsWith("evolucao/"));
  if (!sequencia.length) return undefined;
  const pontos = [{ rotulo: "Antes", sha: sequencia[0].inicio }, ...sequencia.map((e) => ({ rotulo: e.descricao.split(" · ")[0], sha: e.fim }))];
  const evolucao = [];
  for (const ponto of pontos) {
    console.log(`Evolução: ${ponto.rotulo} (${ponto.sha.slice(0, 7)})...`);
    const destino = path.join(PASTA_RESULTADOS, "tmp", "evolucao", ponto.sha.slice(0, 7));
    fs.mkdirSync(destino, { recursive: true });
    const r = capturar(`git archive ${ponto.sha} ${MVPS.map((m) => `${m.pasta}/src`).join(" ")} | tar -x -C "${destino}"`);
    if (r.codigo !== 0) {
      console.warn(`  commit ${ponto.sha} não encontrado; ponto ignorado.`);
      continue;
    }
    const item = { rotulo: ponto.rotulo, sha: ponto.sha };
    for (const mvp of MVPS) {
      const m = await medirSrc(path.join(destino, mvp.pasta, "src"), `evo-${mvp.id}`);
      item[mvp.id] = Object.fromEntries(CAMPOS_EVOLUCAO.map((c) => [c, m[c]]));
    }
    evolucao.push(item);
  }
  return evolucao;
}

// ---------- 6. JavaScript enviado ao navegador (precisa de "npm run build" antes) ----------
function medirBundle() {
  const zlib = globalThis.process.getBuiltinModule("node:zlib");
  const saida = {};
  for (const mvp of MVPS) {
    const pasta = path.join(RAIZ, mvp.pasta, ".next", "static", "chunks");
    if (!fs.existsSync(pasta)) return null;
    const js = fs.readdirSync(pasta, { recursive: true }).filter((a) => String(a).endsWith(".js")).map((a) => fs.readFileSync(path.join(pasta, String(a))));
    saida[mvp.id] = {
      arquivosJs: js.length,
      kbJs: arred(js.reduce((t, b) => t + b.length, 0) / 1024, 1),
      kbJsGzip: arred(js.reduce((t, b) => t + zlib.gzipSync(b).length, 0) / 1024, 1),
    };
  }
  return saida;
}

// ---------- execução ----------
async function main() {
  fs.mkdirSync(PASTA_RESULTADOS, { recursive: true });
  const resultado = { geradoEm: new Date().toISOString(), mvps: {} };

  for (const mvp of MVPS) {
    console.log(`Medindo ${mvp.nome}...`);
    resultado.mvps[mvp.id] = { nome: mvp.nome, ...(await medirSrc(path.join(RAIZ, mvp.pasta, "src"), mvp.id)) };
  }

  const arquivoEscala = path.join(PASTA_RESULTADOS, "escalabilidade.json");
  if (fs.existsSync(arquivoEscala)) resultado.escalabilidade = JSON.parse(fs.readFileSync(arquivoEscala, "utf8"));
  if (resultado.escalabilidade && !process.argv.includes("--sem-evolucao")) resultado.evolucao = await medirEvolucao(resultado.escalabilidade.experimentos);
  const bundle = medirBundle();
  if (bundle) resultado.bundle = bundle;

  fs.writeFileSync(path.join(PASTA_RESULTADOS, "metricas.json"), JSON.stringify(resultado, null, 2));
  fs.writeFileSync(path.join(PASTA_RESULTADOS, "resumo.md"), gerarMarkdown(resultado));
  const html = path.join(PASTA_RESULTADOS, "relatorio.html");
  fs.writeFileSync(html, gerarHtml(resultado));
  fs.rmSync(path.join(PASTA_RESULTADOS, "tmp"), { recursive: true, force: true });

  // O painel do TCC (site) lê uma cópia destes dados.
  const pastaPainel = path.join(RAIZ, "painel-tcc", "src", "dados");
  if (fs.existsSync(path.dirname(pastaPainel))) {
    fs.mkdirSync(pastaPainel, { recursive: true });
    fs.writeFileSync(path.join(pastaPainel, "metricas.json"), JSON.stringify(resultado, null, 2));
  }

  console.table(
    Object.fromEntries(
      Object.entries(resultado.mvps).map(([id, m]) => [
        id,
        { arquivos: m.arquivos, linhas: m.linhasCodigo, ciclomaticaMax: m.ciclomaticaMaxima, cognitivaMax: m.cognitivaMaxima, duplicacao: m.percentualDuplicado + "%", acessamBanco: m.arquivosAcessamBanco, reutilizados: m.componentesReutilizados },
      ]),
    ),
  );
  console.log("\nRelatório: metricas/resultados/relatorio.html");
  if (!process.argv.includes("--sem-abrir")) abrirNoNavegador(html);
}

main().catch((e) => {
  console.error("Erro ao coletar métricas:", e);
  process.exit(1);
});
