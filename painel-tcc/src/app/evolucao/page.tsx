import { GraficoLinhas } from "@/componentes/GraficoLinhas";
import { Legenda } from "@/componentes/Legenda";
import { METRICAS_EVOLUCAO, metricas } from "@/lib/dados";

export default function Evolucao() {
  const pontos = metricas.evolucao ?? [];
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold">Evolução do código</h1>
        <p className="mt-1 max-w-3xl text-sm" style={{ color: "var(--text-secondary)" }}>
          As mesmas métricas, medidas no código ao fim de cada experimento (E3 a E12). Mostra como cada arquitetura se comporta à medida
          que a plataforma cresce, e não só a foto final.
        </p>
        <div className="mt-3">
          <Legenda />
        </div>
      </section>
      {pontos.length === 0 ? (
        <p className="text-sm">Sem dados de evolução. Rode npm run escalabilidade e depois npm run metricas.</p>
      ) : (
        <section className="grid gap-4 md:grid-cols-2">
          {METRICAS_EVOLUCAO.map((m) => (
            <div key={m.chave}>
              <GraficoLinhas
                titulo={m.rotulo}
                unidade={m.unidade}
                rotulos={pontos.map((p) => p.rotulo)}
                valores={{ A: pontos.map((p) => p.A[m.chave]), B: pontos.map((p) => p.B[m.chave]) }}
              />
              <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                {m.leitura}
              </p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
