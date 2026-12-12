// Avalia o assistente (RAG) com perguntas de resposta conhecida.
// Uso: node metricas/avaliar-rag.mjs [URL do MVP A]  ->  metricas/resultados/avaliacao-rag.json
// O pipeline é o mesmo nos dois MVPs (mesma busca, limiar e modelo); a avaliação usa a rota /api/assistente do A.
import fs from "node:fs";
import path from "node:path";
import { RAIZ } from "../scripts/util.mjs";

export const NAO_ENCONTREI = /não encontrei/i;

/** Calcula as métricas a partir das respostas (também usado no navegador). */
export function resumir(itens) {
  const dentro = itens.filter((i) => i.esperado);
  const fora = itens.filter((i) => !i.esperado);
  const pos = (i) => i.fontes.findIndex((f) => f.slug === i.esperado);
  const pct = (n, d) => Math.round((100 * n) / (d || 1));
  return {
    perguntas: itens.length,
    acertoPrimeiraFontePct: pct(dentro.filter((i) => pos(i) === 0).length, dentro.length),
    acertoTresPrimeirasPct: pct(dentro.filter((i) => pos(i) >= 0 && pos(i) < 3).length, dentro.length),
    naoEncontreiIndevidoPct: pct(dentro.filter((i) => NAO_ENCONTREI.test(i.resposta)).length, dentro.length),
    // Resposta traz o fato esperado (campo "contem" da pergunta), sem diferenciar maiúsculas.
    fatoCorretoPct: pct(dentro.filter((i) => i.contem && i.resposta.toLowerCase().includes(i.contem.toLowerCase())).length, dentro.filter((i) => i.contem).length),
    recusaCorretaForaDoEscopoPct: pct(fora.filter((i) => NAO_ENCONTREI.test(i.resposta)).length, fora.length),
    erros: itens.filter((i) => i.erro).length,
    tempoMedioMs: Math.round(itens.reduce((s, i) => s + i.ms, 0) / itens.length),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const url = process.argv[2] ?? "http://localhost:3001";
  const perguntas = JSON.parse(fs.readFileSync(path.join(RAIZ, "metricas/avaliacao-rag/perguntas.json"), "utf8"));
  const itens = [];
  for (const p of perguntas) {
    const inicio = Date.now();
    const r = await fetch(`${url}/api/assistente`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ pergunta: p.pergunta }) });
    const d = await r.json().catch(() => ({}));
    itens.push({ ...p, resposta: d.resposta ?? "", fontes: d.fontes ?? [], erro: !r.ok, ms: Date.now() - inicio });
  }
  const saida = { geradoEm: new Date().toISOString(), url, resumo: resumir(itens), itens };
  fs.writeFileSync(path.join(RAIZ, "metricas/resultados/avaliacao-rag.json"), JSON.stringify(saida, null, 2) + "\n");
  console.table(saida.resumo);
}
