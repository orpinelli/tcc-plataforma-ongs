import { CORES, metricas, type Mvp } from "@/lib/dados";
import { ficha } from "@/lib/arquitetura";

function Marcas({ banco, cliente }: { banco: boolean; cliente: boolean }) {
  return (
    <span className="ml-1 inline-flex gap-1">
      {banco && (
        <span className="rounded px-1 text-[10px]" style={{ background: "var(--track)" }} title="Acessa o banco">
          banco
        </span>
      )}
      {cliente && (
        <span className="rounded px-1 text-[10px]" style={{ background: "var(--track)" }} title="Roda no navegador">
          cliente
        </span>
      )}
    </span>
  );
}

export function ArquivosDestaque() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {(["A", "B"] as Mvp[]).map((mvp) => {
        const f = ficha(metricas.mvps[mvp]);
        return (
          <div key={mvp} className="cartao p-5" style={{ borderTop: `4px solid ${CORES[mvp]}` }}>
            <p className="text-sm font-semibold">MVP {mvp} · maiores arquivos</p>
            <table className="mt-2 w-full text-xs">
              <thead>
                <tr style={{ color: "var(--text-secondary)" }}>
                  <th className="py-1 text-left font-medium">Arquivo</th>
                  <th className="py-1 pl-3 text-right font-medium">Linhas</th>
                  <th className="py-1 pl-3 text-right font-medium" title="Quantos arquivos ele importa">
                    Importa
                  </th>
                </tr>
              </thead>
              <tbody>
                {f.maiores.map((a) => (
                  <tr key={a.caminho} className="border-t" style={{ borderColor: "var(--border)" }}>
                    <td className="py-1 font-mono">
                      {a.caminho}
                      <Marcas banco={a.acessaBanco} cliente={a.cliente} />
                    </td>
                    <td className="py-1 text-right tabular-nums">{a.linhas}</td>
                    <td className="py-1 text-right tabular-nums">{a.dependencias}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm font-semibold">Mais usados por outros arquivos</p>
            <table className="mt-2 w-full text-xs">
              <tbody>
                {f.maisUsados.map((a) => (
                  <tr key={a.caminho} className="border-t" style={{ borderColor: "var(--border)" }}>
                    <td className="py-1 font-mono">{a.caminho}</td>
                    <td className="py-1 text-right tabular-nums">{a.usadoPor} {a.usadoPor === 1 ? "uso" : "usos"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
