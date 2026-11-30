import { GraficoBarrasHorizontais, GraficoColunas } from "@/components/molecules";
import { gastosPorCategoria, gastosPorMes } from "../graficos";
import type { Prestacao } from "../modelo";

export function GraficosTransparencia({ prestacoes }: { prestacoes: Prestacao[] }) {
  if (prestacoes.length === 0) return null;
  return (
    <div className="my-4 grid gap-4 md:grid-cols-2">
      <GraficoBarrasHorizontais titulo="Gastos por categoria" pontos={gastosPorCategoria(prestacoes)} />
      <GraficoColunas titulo="Gastos por mês" pontos={gastosPorMes(prestacoes)} />
    </div>
  );
}
