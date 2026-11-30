import { CORES, formatar, type Mvp } from "@/lib/dados";

type Props = { titulo: string; subtitulo?: string; categorias: string[]; valores: Record<Mvp, number[]>; unidade?: string };

/** Para cada categoria, duas barras (A e B) na mesma escala. */
export function BarrasAgrupadas({ titulo, subtitulo, categorias, valores, unidade = "" }: Props) {
  const max = Math.max(...valores.A, ...valores.B, 1e-9);
  return (
    <figure className="cartao p-4">
      <figcaption className="text-sm font-semibold">{titulo}</figcaption>
      {subtitulo && (
        <p className="mt-0.5 text-xs" style={{ color: "var(--text-secondary)" }}>
          {subtitulo}
        </p>
      )}
      <div className="mt-3 space-y-3">
        {categorias.map((c, i) => (
          <div key={c}>
            <p className="mb-1 text-xs" style={{ color: "var(--text-secondary)" }}>
              {c}
            </p>
            {(["A", "B"] as Mvp[]).map((mvp) => (
              <div key={mvp} className="mt-1 grid grid-cols-[20px_1fr_auto] items-center gap-2" title={`MVP ${mvp} · ${c}: ${formatar(valores[mvp][i], unidade)}`}>
                <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {mvp}
                </span>
                <span className="h-3 overflow-hidden rounded" style={{ background: "var(--track)" }}>
                  <span className="block h-full rounded-r" style={{ width: `${Math.max(1.5, (valores[mvp][i] / max) * 100)}%`, background: CORES[mvp] }} />
                </span>
                <span className="min-w-14 text-right text-xs tabular-nums">{formatar(valores[mvp][i], unidade)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </figure>
  );
}
