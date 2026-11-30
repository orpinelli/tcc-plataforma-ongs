import type { Prestacao } from "./modelo";

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const QTD_MESES = 6;

export type Ponto = { rotulo: string; valor: number };

function agrupar(prestacoes: Prestacao[], chave: (p: Prestacao) => string) {
  const grupos = new Map<string, number>();
  for (const p of prestacoes) grupos.set(chave(p), (grupos.get(chave(p)) ?? 0) + p.valor);
  return [...grupos];
}

/** Total por categoria, do maior para o menor. */
export const gastosPorCategoria = (prestacoes: Prestacao[]): Ponto[] =>
  agrupar(prestacoes, (p) => p.categoria)
    .sort((a, b) => b[1] - a[1])
    .map(([rotulo, valor]) => ({ rotulo, valor }));

/** Total dos últimos meses com gastos, em ordem cronológica (rótulo "nov/26"). */
export const gastosPorMes = (prestacoes: Prestacao[]): Ponto[] =>
  agrupar(prestacoes, (p) => p.data.slice(0, 7))
    .sort()
    .slice(-QTD_MESES)
    .map(([mes, valor]) => ({ rotulo: `${MESES[Number(mes.slice(5, 7)) - 1]}/${mes.slice(2, 4)}`, valor }));
