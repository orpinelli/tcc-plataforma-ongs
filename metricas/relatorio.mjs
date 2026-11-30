// Monta o relatório (HTML e Markdown) a partir das métricas coletadas.

/** Definição de cada métrica: grupo, rótulo, direção ("menor" ou "maior" é melhor; "info" = só contexto). */
export const METRICAS = [
  { grupo: "Tamanho", chave: "arquivos", rotulo: "Arquivos de código", melhor: "info", ajuda: "Quantidade de arquivos .ts/.tsx." },
  { grupo: "Tamanho", chave: "linhasCodigo", rotulo: "Linhas de código", melhor: "info", ajuda: "Sem linhas em branco e comentários." },
  { grupo: "Tamanho", chave: "mediaLinhasArquivo", rotulo: "Média de linhas por arquivo", melhor: "menor", ajuda: "Arquivos menores são mais fáceis de entender." },
  { grupo: "Tamanho", chave: "maiorArquivo", rotulo: "Maior arquivo (linhas)", melhor: "menor", detalhe: "maiorArquivoNome" },
  { grupo: "Tamanho", chave: "arquivosGrandes", rotulo: "Arquivos com mais de 150 linhas", melhor: "menor" },
  { grupo: "Complexidade", chave: "ciclomaticaMedia", rotulo: "Complexidade ciclomática média", melhor: "menor", ajuda: "Caminhos possíveis por função." },
  { grupo: "Complexidade", chave: "ciclomaticaMaxima", rotulo: "Complexidade ciclomática máxima", melhor: "menor" },
  { grupo: "Complexidade", chave: "cognitivaMaxima", rotulo: "Complexidade cognitiva máxima", melhor: "menor", ajuda: "Dificuldade de leitura (método SonarSource)." },
  { grupo: "Complexidade", chave: "funcoesCognitivaAlta", rotulo: "Funções com complexidade cognitiva acima de 15", melhor: "menor" },
  { grupo: "Duplicação", chave: "percentualDuplicado", rotulo: "Código duplicado (%)", melhor: "menor", unidade: "%" },
  { grupo: "Duplicação", chave: "blocosDuplicados", rotulo: "Blocos duplicados", melhor: "menor" },
  { grupo: "Acoplamento", chave: "mediaDependencias", rotulo: "Média de dependências internas por arquivo", melhor: "info", ajuda: "Arquivos menores e mais focados tendem a importar mais peças pequenas." },
  { grupo: "Acoplamento", chave: "dependenciasCirculares", rotulo: "Dependências circulares", melhor: "menor" },
  { grupo: "Acoplamento", chave: "arquivosAcessamBanco", rotulo: "Arquivos que acessam o banco diretamente", melhor: "menor", ajuda: "Quanto menor, mais isolada a camada de dados." },
  { grupo: "Reuso", chave: "componentesReutilizados", rotulo: "Componentes usados em 2 ou mais arquivos", melhor: "maior" },
  { grupo: "Reuso", chave: "maiorReuso", rotulo: "Uso do arquivo mais reutilizado", melhor: "maior", detalhe: "maiorReusoNome" },
];

const METRICAS_ESCALA = [
  { chave: "arquivosAlterados", rotulo: "Arquivos alterados", melhor: "menor" },
  { chave: "arquivosNovos", rotulo: "Arquivos novos", melhor: "info" },
  { chave: "trechosAlterados", rotulo: "Trechos de código alterados", melhor: "menor" },
  { chave: "linhasAdicionadas", rotulo: "Linhas adicionadas", melhor: "menor" },
  { chave: "linhasRemovidas", rotulo: "Linhas removidas", melhor: "menor" },
  { chave: "linhasEmArquivosExistentes", rotulo: "Linhas mudadas em arquivos que já existiam", melhor: "menor" },
  { chave: "maiorMudancaEmUmArquivo", rotulo: "Maior mudança em um único arquivo (linhas)", melhor: "menor" },
  { chave: "maiorArquivoTocado", rotulo: "Tamanho do maior arquivo alterado (linhas)", melhor: "menor" },
];

function vencedor(m, a, b) {
  if (m.melhor === "info" || a === b) return "";
  const bMelhor = m.melhor === "menor" ? b < a : b > a;
  return bMelhor ? "B" : "A";
}

const fmt = (v, unidade = "") => (typeof v === "number" ? v.toLocaleString("pt-BR") + unidade : "-");
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// ---------------- Markdown (para colar no TCC) ----------------
export function gerarMarkdown(r) {
  const A = r.mvps.A;
  const B = r.mvps.B;
  const linhas = [
    "# Resumo das métricas",
    "",
    `Gerado em ${new Date(r.geradoEm).toLocaleString("pt-BR")}. Comando: \`npm run metricas\`.`,
    "",
    "| Grupo | Métrica | MVP A (sem padrões) | MVP B (com padrões) | Melhor |",
    "| --- | --- | ---: | ---: | :---: |",
    ...METRICAS.map((m) => `| ${m.grupo} | ${m.rotulo} | ${fmt(A[m.chave], m.unidade)} | ${fmt(B[m.chave], m.unidade)} | ${vencedor(m, A[m.chave], B[m.chave]) || "—"} |`),
  ];
  const experimentos = r.escalabilidade?.experimentos ?? [];
  for (const e of experimentos) {
    linhas.push(
      "",
      `## Escalabilidade: ${e.descricao} (porte ${e.porte.toLowerCase()})`,
      "",
      "| Métrica | MVP A | MVP B | Melhor |",
      "| --- | ---: | ---: | :---: |",
      ...METRICAS_ESCALA.map((m) => `| ${m.rotulo} | ${fmt(e.A[m.chave])} | ${fmt(e.B[m.chave])} | ${vencedor(m, e.A[m.chave], e.B[m.chave]) || "—"} |`),
      "",
      `Arquivos alterados no MVP A: ${e.A.arquivos.map((a) => "`" + a + "`").join(", ")}`,
      "",
      `Arquivos alterados no MVP B: ${e.B.arquivos.map((a) => "`" + a + "`").join(", ")}`,
    );
  }
  if (!experimentos.length) linhas.push("", "_Testes de escalabilidade ainda não executados: rode `npm run escalabilidade`._");
  return linhas.join("\n") + "\n";
}

// ---------------- HTML (relatório visual) ----------------
function cartao(m, a, b, detalheA, detalheB) {
  const max = Math.max(a, b, 1e-9);
  const v = vencedor(m, a, b);
  const barra = (id, valor, detalhe) => `
    <div class="linha" tabindex="0" data-dica="MVP ${id}: ${esc(fmt(valor, m.unidade))}${detalhe ? " · " + esc(detalhe) : ""}">
      <span class="nome">MVP ${id}</span>
      <span class="trilho"><span class="barra s${id}" style="width:${Math.max(2, (valor / max) * 100)}%"></span></span>
      <span class="valor">${fmt(valor, m.unidade)}${v === id ? ' <span class="selo">melhor</span>' : ""}</span>
    </div>`;
  const direcao = m.melhor === "menor" ? "Menor é melhor" : m.melhor === "maior" ? "Maior é melhor" : "Informativo";
  return `
  <article class="cartao">
    <h3>${esc(m.rotulo)}</h3>
    <p class="direcao">${direcao}${m.ajuda ? " · " + esc(m.ajuda) : ""}</p>
    ${barra("A", a, detalheA)}
    ${barra("B", b, detalheB)}
  </article>`;
}

export function gerarHtml(r) {
  const A = r.mvps.A;
  const B = r.mvps.B;
  const grupos = [...new Set(METRICAS.map((m) => m.grupo))];
  const secoes = grupos
    .map(
      (g) => `
    <section>
      <h2>${g}</h2>
      <div class="grade">
        ${METRICAS.filter((m) => m.grupo === g)
          .map((m) => cartao(m, A[m.chave], B[m.chave], m.detalhe && A[m.detalhe], m.detalhe && B[m.detalhe]))
          .join("")}
      </div>
    </section>`,
    )
    .join("");

  const experimentos = r.escalabilidade?.experimentos ?? [];
  const escala = experimentos.length
    ? experimentos
        .map(
          (e) => `
    <section>
      <h2>Escalabilidade: ${esc(e.descricao)} <span class="sub">· porte ${esc(e.porte.toLowerCase())}</span></h2>
      <div class="grade">${METRICAS_ESCALA.map((m) => cartao(m, e.A[m.chave], e.B[m.chave])).join("")}</div>
      <p class="nota">MVP A: ${e.A.arquivos.map(esc).join(", ")}<br>MVP B: ${e.B.arquivos.map(esc).join(", ")}</p>
    </section>`,
        )
        .join("")
    : `<section><h2>Escalabilidade</h2><p class="nota">Ainda não executado. Rode <code>npm run escalabilidade</code> e depois <code>npm run metricas</code>.</p></section>`;

  const placar = METRICAS.reduce((p, m) => ((p[vencedor(m, A[m.chave], B[m.chave])] = (p[vencedor(m, A[m.chave], B[m.chave])] ?? 0) + 1), p), {});
  const tabela = METRICAS.map(
    (m) => `<tr><td>${m.grupo}</td><td>${esc(m.rotulo)}</td><td class="num">${fmt(A[m.chave], m.unidade)}</td><td class="num">${fmt(B[m.chave], m.unidade)}</td><td>${vencedor(m, A[m.chave], B[m.chave]) || "—"}</td></tr>`,
  ).join("");

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Métricas — MVP A x MVP B</title>
<style>
  .viz-root {
    color-scheme: light;
    --surface-0: #f6f7f6; --surface-1: #ffffff; --border: #e3e5e3;
    --text-primary: #191919; --text-secondary: #666666; --track: #eef0ee;
    --series-1: #257de0; --series-2: #f47230;
  }
  @media (prefers-color-scheme: dark) {
    .viz-root {
      color-scheme: dark;
      --surface-0: #111111; --surface-1: #191919; --border: #2c2c2c;
      --text-primary: #efefef; --text-secondary: #9c9c9c; --track: #262626;
      --series-1: #338ced; --series-2: #e76624;
    }
  }
  * { box-sizing: border-box; }
  body { margin: 0; }
  .viz-root { background: var(--surface-0); color: var(--text-primary); font: 14px/1.45 system-ui, "Segoe UI", Roboto, Arial, sans-serif; min-height: 100vh; padding: 32px 24px 48px; }
  .pagina { max-width: 1100px; margin: 0 auto; }
  h1 { font-size: 24px; margin: 0 0 4px; }
  h2 { font-size: 17px; margin: 32px 0 12px; }
  h3 { font-size: 14px; margin: 0; font-weight: 600; }
  .sub, .direcao, .nota { color: var(--text-secondary); }
  .direcao { font-size: 12px; margin: 2px 0 12px; }
  .legenda { display: flex; gap: 20px; margin: 16px 0 0; font-size: 13px; }
  .legenda span::before { content: ""; display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 6px; vertical-align: -1px; }
  .legenda .a::before { background: var(--series-1); }
  .legenda .b::before { background: var(--series-2); }
  .placar { display: flex; gap: 12px; margin-top: 20px; flex-wrap: wrap; }
  .placar div { background: var(--surface-1); border: 1px solid var(--border); border-radius: 8px; padding: 12px 16px; min-width: 150px; }
  .placar strong { display: block; font-size: 28px; }
  .grade { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 12px; }
  .cartao { background: var(--surface-1); border: 1px solid var(--border); border-radius: 8px; padding: 14px 16px; }
  .linha { display: grid; grid-template-columns: 52px 1fr auto; align-items: center; gap: 10px; margin-top: 6px; position: relative; outline: none; }
  .nome { font-size: 12px; color: var(--text-secondary); }
  .trilho { height: 14px; background: var(--track); border-radius: 4px; overflow: hidden; }
  .barra { display: block; height: 100%; border-radius: 0 4px 4px 0; }
  .sA { background: var(--series-1); }
  .sB { background: var(--series-2); }
  .valor { font-variant-numeric: tabular-nums; font-size: 13px; min-width: 64px; text-align: right; }
  .selo { font-size: 11px; color: var(--text-secondary); border: 1px solid var(--border); border-radius: 999px; padding: 0 6px; margin-left: 4px; }
  .linha:hover::after, .linha:focus::after { content: attr(data-dica); position: absolute; left: 62px; bottom: 120%; background: var(--text-primary); color: var(--surface-1); font-size: 12px; padding: 4px 8px; border-radius: 4px; white-space: nowrap; z-index: 2; }
  details { margin-top: 32px; }
  table { width: 100%; border-collapse: collapse; background: var(--surface-1); border: 1px solid var(--border); margin-top: 8px; }
  th, td { padding: 6px 10px; border-bottom: 1px solid var(--border); text-align: left; font-size: 13px; }
  .num { text-align: right; font-variant-numeric: tabular-nums; }
  code { background: var(--track); padding: 1px 5px; border-radius: 4px; }
</style>
</head>
<body>
<div class="viz-root">
<div class="pagina">
  <h1>Métricas de código — MVP A x MVP B</h1>
  <p class="sub">Gerado em ${new Date(r.geradoEm).toLocaleString("pt-BR")}. Mesmas funcionalidades; muda apenas a aplicação de padrões de projeto.</p>
  <div class="legenda"><span class="a">MVP A — sem padrões</span><span class="b">MVP B — com padrões</span></div>
  <div class="placar">
    <div><span class="sub">Métricas favoráveis ao MVP A</span><strong>${placar.A ?? 0}</strong></div>
    <div><span class="sub">Métricas favoráveis ao MVP B</span><strong>${placar.B ?? 0}</strong></div>
    <div><span class="sub">Empates ou informativas</span><strong>${placar[""] ?? 0}</strong></div>
  </div>
  ${secoes}
  ${escala}
  <details>
    <summary>Ver todas as métricas em tabela</summary>
    <table>
      <thead><tr><th>Grupo</th><th>Métrica</th><th class="num">MVP A</th><th class="num">MVP B</th><th>Melhor</th></tr></thead>
      <tbody>${tabela}</tbody>
    </table>
  </details>
</div>
</div>
</body>
</html>`;
}
