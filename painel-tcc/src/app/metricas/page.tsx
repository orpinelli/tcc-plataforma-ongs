import { CartaoComparativo } from "@/componentes/CartaoComparativo";
import { Legenda } from "@/componentes/Legenda";
import { formatar, METRICAS, metricas, vencedor } from "@/lib/dados";

export default function Metricas() {
  const grupos = [...new Set(METRICAS.map((m) => m.grupo))];
  const A = metricas.mvps.A;
  const B = metricas.mvps.B;
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold">Métricas de código</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
          ESLint (complexidade), SonarJS (complexidade cognitiva), jscpd (duplicação) e grafo de imports (acoplamento e reuso).
        </p>
        <div className="mt-3">
          <Legenda />
        </div>
      </section>
      {grupos.map((g) => (
        <section key={g}>
          <h2 className="mb-3 text-lg font-semibold">{g}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {METRICAS.filter((m) => m.grupo === g).map((m) => (
              <CartaoComparativo key={m.chave} metrica={m} a={Number(A[m.chave])} b={Number(B[m.chave])} />
            ))}
          </div>
        </section>
      ))}
      <details>
        <summary className="cursor-pointer text-sm">Ver em tabela</summary>
        <table className="cartao mt-2 w-full text-sm">
          <tbody>
            {METRICAS.map((m) => (
              <tr key={m.chave} className="border-t" style={{ borderColor: "var(--border)" }}>
                <td className="px-3 py-1.5">{m.rotulo}</td>
                <td className="px-3 py-1.5 text-right tabular-nums">{formatar(Number(A[m.chave]), m.unidade)}</td>
                <td className="px-3 py-1.5 text-right tabular-nums">{formatar(Number(B[m.chave]), m.unidade)}</td>
                <td className="px-3 py-1.5">{vencedor(m, Number(A[m.chave]), Number(B[m.chave])) ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
