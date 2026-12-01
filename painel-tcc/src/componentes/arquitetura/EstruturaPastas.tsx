import { CORES, formatar, metricas, type Mvp } from "@/lib/dados";
import { pastas } from "@/lib/arquitetura";

export function EstruturaPastas() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {(["A", "B"] as Mvp[]).map((mvp) => {
        const lista = pastas(metricas.mvps[mvp].listaArquivos);
        const maior = Math.max(...lista.map((p) => p.linhas), 1);
        return (
          <div key={mvp} className="cartao p-5">
            <p className="text-sm font-semibold">
              MVP {mvp} · {lista.length} pastas
            </p>
            <ul className="mt-3 space-y-1.5">
              {lista.map((p) => (
                <li key={p.pasta} className="grid grid-cols-[minmax(0,1fr)_120px_70px] items-center gap-2 text-xs" title={`${p.pasta}: ${p.arquivos} arquivos, ${p.linhas} linhas`}>
                  <span className="truncate font-mono">{p.pasta}/</span>
                  <span className="h-2 overflow-hidden rounded" style={{ background: "var(--track)" }}>
                    <span className="block h-full rounded-r" style={{ width: `${(p.linhas / maior) * 100}%`, background: CORES[mvp] }} />
                  </span>
                  <span className="text-right tabular-nums" style={{ color: "var(--text-secondary)" }}>
                    {p.arquivos} · {formatar(p.linhas)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
