import { CORES, metricas, type Experimento } from "@/lib/dados";

const nome = (e: Experimento) => e.descricao.split(" · ")[0].replace(/^Novo tipo.*/, "Voluntariado").replace(/^Assistente.*/, "RAG");
const titulo = (e: Experimento) => e.descricao.split(" · ")[1] ?? e.descricao;

/** Cronograma: cada experimento de escalabilidade, na ordem em que foi feito. */
export function LinhaDoTempo() {
  const lista = (metricas.escalabilidade?.experimentos ?? []).filter((e) => (e as Experimento & { data?: string }).data);
  if (!lista.length) return <p className="text-sm">Rode npm run escalabilidade para gerar a linha do tempo.</p>;
  return (
    <div className="cartao overflow-x-auto p-5">
      <ol className="flex min-w-max gap-0">
        {lista.map((e, i) => {
          const data = new Date((e as Experimento & { data: string }).data);
          return (
            <li key={e.id} className="relative w-36 pr-3" style={{ animation: `surgir .4s ease-out ${i * 0.08}s both` }}>
              <div className="flex items-center">
                <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: "#191919" }} />
                {i < lista.length - 1 && <span className="h-px flex-1" style={{ background: "#c3c9cf" }} />}
              </div>
              <p className="mt-2 text-xs font-semibold">{nome(e)}</p>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                {titulo(e)}
              </p>
              <p className="mt-1 text-[11px]" style={{ color: "var(--text-secondary)" }}>
                {data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })} ·{" "}
                <span style={{ color: CORES.A }}>A {e.A.arquivosAlterados}</span> / <span style={{ color: CORES.B }}>B {e.B.arquivosAlterados}</span> arq.
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
