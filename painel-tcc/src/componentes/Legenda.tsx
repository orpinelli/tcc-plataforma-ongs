import { CORES, NOMES, type Mvp } from "@/lib/dados";

export function Legenda() {
  return (
    <div className="flex flex-wrap gap-5 text-sm">
      {(["A", "B"] as Mvp[]).map((m) => (
        <span key={m} className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: CORES[m] }} />
          {NOMES[m]}
        </span>
      ))}
    </div>
  );
}
