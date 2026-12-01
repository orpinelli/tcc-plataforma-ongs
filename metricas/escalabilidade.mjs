// Testes de escalabilidade: quanto código foi preciso mudar em cada MVP
// para adicionar a MESMA funcionalidade nova. Cada experimento é marcado por
// dois commits do Git (início e fim), então o resultado pode ser repetido por qualquer pessoa.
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
    inicio: "78ce92cde52b7e65f93e483891c893ca24d95ba1",
    fim: "84e5e705c75f561a57c03cd5f88b2cbeead85fcc",
  },
  {
    id: "rag",
    descricao: "Assistente com IA (RAG: busca semântica + Gemini)",
    porte: "Grande",
    branch: "main",
    inicio: "0115cd674ff8642eadd4e567d409c7084e39bd7b",
    fim: "d70fbd9f3656f6ff6e164b438fa4df61ba74cd33",
  },
  {
    id: "identidade-visual",
    descricao: "E3 · Nova identidade visual, página inicial e busca",
    porte: "Grande",
    branch: "evolucao/v2",
    inicio: "f1dfaef7f28f1aad8589ba0de9b0ed4640d60997",
    fim: "7a93e536ab3b64311322f532ea6463b014e9bd93",
  },
  {
    id: "doacao",
    descricao: "E4 · Simulação de doação (Pix ou cartão)",
    porte: "Médio",
    branch: "evolucao/v2",
    inicio: "7a93e536ab3b64311322f532ea6463b014e9bd93",
    fim: "0344cb71ce974a81c7f81cd92e3bd4d7168379ed",
  },
  {
    id: "graficos",
    descricao: "E5 · Transparência com gráficos",
    porte: "Pequeno",
    branch: "evolucao/v2",
    inicio: "0344cb71ce974a81c7f81cd92e3bd4d7168379ed",
    fim: "49f4275655223ddc899f8b0d8f5186db0316e295",
  },
  {
    id: "campanhas",
    descricao: "E6 · Campanhas com prazo",
    porte: "Médio",
    branch: "evolucao/v2",
    inicio: "49f4275655223ddc899f8b0d8f5186db0316e295",
    fim: "4870bc51b76d3d0b6f2545bbabab9d66ea330fa8",
  },
  {
    id: "novidades",
    descricao: "E7 · Mural de novidades",
    porte: "Médio",
    branch: "evolucao/v2",
    inicio: "4870bc51b76d3d0b6f2545bbabab9d66ea330fa8",
    fim: "3365f4da420fe44f8edd999ed7ff383dfcd64de6",
  },
  {
    id: "seguir",
    descricao: "E8 · Seguir ONGs",
    porte: "Pequeno",
    branch: "evolucao/v2",
    inicio: "3365f4da420fe44f8edd999ed7ff383dfcd64de6",
    fim: "ddfc7bda9212f59a775ff2ad729537967d59a27b",
  },
  {
    id: "sobre-contato-mapa",
    descricao: "E9 · Sobre, contato e mapa",
    porte: "Médio",
    branch: "evolucao/v2",
    inicio: "ddfc7bda9212f59a775ff2ad729537967d59a27b",
    fim: "5e24236c7cff517996100bcea33906f36c40e676",
  },
  {
    id: "galeria",
    descricao: "E10 · Galeria de fotos",
    porte: "Médio",
    branch: "evolucao/v2",
    inicio: "5e24236c7cff517996100bcea33906f36c40e676",
    fim: "4a4f2538b9e833d741d2b0a9bc0e204e2839cff5",
  },
  {
    id: "logo",
    descricao: "E11 · Logo das ONGs",
    porte: "Pequeno",
    branch: "evolucao/v3",
    inicio: "a673610401194cc653945b88426d8cb03a044aea",
    fim: "1eace42644a976ab285de8dc71aabab661fb5d6c",
  },
  {
    id: "localidade",
    descricao: "E12 · Busca por localidade",
    porte: "Médio",
    branch: "evolucao/v3",
    inicio: "a29396f9ab10bb7f7794ea16166e25bc98f1e3aa",
    fim: "6a7a67946af80c7195a8951ef228a59d7d527bc1",
  },
  {
    id: "atalhos-admin",
    descricao: "E13 · Atalhos do administrador",
    porte: "Pequeno",
    branch: "evolucao/v4",
    inicio: "9ccb3d2f716cbb4688ad65b625f8cf917a8f00f9",
    fim: "c2bbd2da4ea3e370986e5f10841f731dee93da2e",
  },
];

// Traz os branches dos experimentos, se faltarem (ignorado quando já existem ou foram integrados).
for (const branch of new Set(EXPERIMENTOS.map((e) => e.branch).filter((b) => b !== "main"))) capturar(`git fetch --quiet origin ${branch}:${branch}`);

const existe = (ref) => capturar(`git rev-parse --verify --quiet ${ref}`).codigo === 0;

function medir(inicio, fim, pasta) {
  const numstat = capturar(`git diff --numstat ${inicio} ${fim} -- ${pasta}`).saida.trim().split("\n").filter(Boolean).map((l) => l.split("\t"));
  const trechos = capturar(`git diff -U0 ${inicio} ${fim} -- ${pasta}`).saida.split("\n").filter((l) => l.startsWith("@@")).length;
  const arquivos = numstat.map(([, , a]) => a.replace(`${pasta}/src/`, "").replace(`${pasta}/`, ""));
  const novos = new Set(capturar(`git diff --diff-filter=A --name-only ${inicio} ${fim} -- ${pasta}`).saida.trim().split("\n").filter(Boolean));
  const mudancas = (l) => Number(l[0]) + Number(l[1]);
  // Tamanho (linhas) de cada arquivo tocado, na versão final: arquivos grandes que mudam sempre são pontos de acoplamento.
  const tamanhos = numstat.map(([, , a]) => capturar(`git show ${fim}:${a}`).saida.split("\n").length - 1);
  return {
    arquivosAlterados: numstat.length,
    arquivosNovos: novos.size,
    linhasEmArquivosExistentes: numstat.filter(([, , a]) => !novos.has(a)).reduce((t, l) => t + mudancas(l), 0),
    maiorMudancaEmUmArquivo: Math.max(0, ...numstat.map(mudancas)),
    maiorArquivoTocado: Math.max(0, ...tamanhos),
    trechosAlterados: trechos,
    linhasAdicionadas: numstat.reduce((t, [a]) => t + Number(a), 0),
    linhasRemovidas: numstat.reduce((t, [, r]) => t + Number(r), 0),
    arquivos,
  };
}

const resultado = { geradoEm: new Date().toISOString(), experimentos: [] };
for (const exp of EXPERIMENTOS) {
  const { inicio, fim } = exp;
  if (!existe(inicio) || !existe(fim)) {
    console.warn(`Commits do experimento "${exp.id}" não encontrados. Clone o repositório completo (sem --depth). Pulando.`);
    continue;
  }
  // Data do commit final: usada na linha do tempo do painel.
  const item = { ...exp, inicio, fim, data: capturar(`git show -s --format=%cI ${fim}`).saida.trim() };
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
        {
          arquivos: e[m.id].arquivosAlterados,
          novos: e[m.id].arquivosNovos,
          trechos: e[m.id].trechosAlterados,
          "+linhas": e[m.id].linhasAdicionadas,
          "-linhas": e[m.id].linhasRemovidas,
          "em existentes": e[m.id].linhasEmArquivosExistentes,
          "maior arquivo": e[m.id].maiorArquivoTocado,
        },
      ]),
    ),
  );
  console.log(`Ver linha a linha: git diff ${e.inicio} ${e.fim}`);
}
console.log("\nPara incluir no relatório: npm run metricas");
