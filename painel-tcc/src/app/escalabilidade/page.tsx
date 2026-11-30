import { CartaoComparativo } from "@/componentes/CartaoComparativo";
import { Legenda } from "@/componentes/Legenda";
import { METRICAS_ESCALA, metricas } from "@/lib/dados";

export default function Escalabilidade() {
  const experimentos = metricas.escalabilidade?.experimentos ?? [];
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold">Escalabilidade</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
          A mesma funcionalidade nova foi adicionada aos dois MVPs. O Git mede quanto código cada um precisou mudar.
        </p>
        <div className="mt-3">
          <Legenda />
        </div>
      </section>
      {experimentos.length === 0 && <p className="text-sm">Nenhum experimento medido. Rode npm run escalabilidade.</p>}
      {experimentos.map((e) => (
        <section key={e.id}>
          <h2 className="text-lg font-semibold">{e.descricao}</h2>
          <p className="mb-3 text-xs" style={{ color: "var(--text-secondary)" }}>
            Porte {e.porte.toLowerCase()} · git diff {e.inicio} {e.fim}
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {METRICAS_ESCALA.map((m) => (
              <CartaoComparativo key={m.chave} metrica={m} a={e.A[m.chave]} b={e.B[m.chave]} />
            ))}
          </div>
          <div className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
            {(["A", "B"] as const).map((mvp) => (
              <div key={mvp} className="cartao p-3">
                <p className="mb-1 font-semibold">Arquivos alterados no MVP {mvp}</p>
                <ul className="list-inside list-disc" style={{ color: "var(--text-secondary)" }}>
                  {e[mvp].arquivos.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
