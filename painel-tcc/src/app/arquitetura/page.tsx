import { AnimacaoMvpA, AnimacaoMvpB } from "@/componentes/AnimacoesArquitetura";
import { CATEGORIAS, Treemap } from "@/componentes/Treemap";
import { metricas } from "@/lib/dados";

export default function Arquitetura() {
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-2xl font-bold">Arquitetura</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
          Como uma requisição percorre cada MVP e como o código está distribuído.
        </p>
      </section>

      <section className="cartao p-5" style={{ borderTop: "4px solid var(--serie-a)" }}>
        <h2 className="font-semibold">MVP A — tudo na página</h2>
        <p className="mb-3 text-sm" style={{ color: "var(--text-secondary)" }}>
          Cada página consulta o banco, valida, formata e desenha a tela. A mesma lógica aparece em vários lugares.
        </p>
        <AnimacaoMvpA />
      </section>

      <section className="cartao p-5" style={{ borderTop: "4px solid var(--serie-b)" }}>
        <h2 className="font-semibold">MVP B — camadas</h2>
        <p className="mb-3 text-sm" style={{ color: "var(--text-secondary)" }}>
          A requisição desce pelas camadas até o banco e volta. Cada camada tem uma responsabilidade e um padrão.
        </p>
        <AnimacaoMvpB />
      </section>

      <section>
        <h2 className="font-semibold">Mapa dos arquivos</h2>
        <p className="mb-3 text-sm" style={{ color: "var(--text-secondary)" }}>
          Cada retângulo é um arquivo; a área é proporcional às linhas de código. Passe o mouse para ver o nome.
        </p>
        <div className="mb-3 flex flex-wrap gap-4 text-xs">
          {CATEGORIAS.map((c) => (
            <span key={c.nome} className="flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: c.cor }} />
              {c.nome}
            </span>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {(["A", "B"] as const).map((m) => (
            <div key={m} className="cartao p-4">
              <p className="mb-2 text-sm font-semibold">
                MVP {m} · {metricas.mvps[m].listaArquivos.length} arquivos
              </p>
              <Treemap arquivos={metricas.mvps[m].listaArquivos} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
