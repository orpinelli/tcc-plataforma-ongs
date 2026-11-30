import { BarrasAgrupadas } from "@/componentes/BarrasAgrupadas";
import { CartaoComparativo } from "@/componentes/CartaoComparativo";
import { Legenda } from "@/componentes/Legenda";
import { METRICAS_ESCALA, metricas, type Experimento } from "@/lib/dados";

const total = (lista: Experimento[], mvp: "A" | "B", chave: string) => lista.reduce((t, e) => t + (e[mvp][chave] ?? 0), 0);
const nome = (e: Experimento) => e.descricao.split(" · ")[0].replace(/^Novo tipo.*/, "Voluntariado").replace(/^Assistente.*/, "RAG");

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
      {experimentos.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Todos os experimentos</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { chave: "arquivosAlterados", rotulo: "Arquivos alterados (soma)", melhor: "menor" as const },
              { chave: "linhasEmArquivosExistentes", rotulo: "Linhas mudadas em arquivos que já existiam (soma)", melhor: "menor" as const },
              { chave: "linhasAdicionadas", rotulo: "Linhas adicionadas (soma)", melhor: "menor" as const },
            ].map((m) => (
              <CartaoComparativo key={m.chave} metrica={{ grupo: "", ...m }} a={total(experimentos, "A", m.chave)} b={total(experimentos, "B", m.chave)} />
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <BarrasAgrupadas
              titulo="Linhas mudadas em arquivos que já existiam"
              subtitulo="Quanto menor, menos risco de quebrar o que já funcionava."
              categorias={experimentos.map(nome)}
              valores={{ A: experimentos.map((e) => e.A.linhasEmArquivosExistentes ?? 0), B: experimentos.map((e) => e.B.linhasEmArquivosExistentes ?? 0) }}
            />
            <BarrasAgrupadas
              titulo="Tamanho do maior arquivo alterado (linhas)"
              subtitulo="No A, a mesma página cresce a cada funcionalidade."
              categorias={experimentos.map(nome)}
              valores={{ A: experimentos.map((e) => e.A.maiorArquivoTocado ?? 0), B: experimentos.map((e) => e.B.maiorArquivoTocado ?? 0) }}
            />
          </div>
        </section>
      )}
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
