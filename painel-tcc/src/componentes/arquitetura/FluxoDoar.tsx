import { CORES, type Mvp } from "@/lib/dados";
import { FLUXO_DOAR } from "@/lib/arquitetura";

export function FluxoDoar() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {(["A", "B"] as Mvp[]).map((mvp) => (
        <div key={mvp} className="cartao p-5" style={{ borderTop: `4px solid ${CORES[mvp]}` }}>
          <p className="text-sm font-semibold">
            MVP {mvp} · {FLUXO_DOAR[mvp].length} passos
          </p>
          <ol className="mt-3 space-y-3">
            {FLUXO_DOAR[mvp].map((p, i) => (
              <li key={p.arquivo} className="flex gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white" style={{ background: CORES[mvp] }}>
                  {i + 1}
                </span>
                <div>
                  <p className="font-mono text-xs">{p.arquivo}</p>
                  <p style={{ color: "var(--text-secondary)" }}>{p.papel}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
