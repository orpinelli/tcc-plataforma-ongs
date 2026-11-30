import { CORES, formatar, vencedor, type DefinicaoMetrica, type Mvp } from "@/lib/dados";

type Props = { metrica: DefinicaoMetrica; a: number; b: number };

/** Duas barras (A e B) na mesma escala; marca qual é melhor. */
export function CartaoComparativo({ metrica, a, b }: Props) {
  const max = Math.max(a, b, 1e-9);
  const melhor = vencedor(metrica, a, b);
  const direcao = metrica.melhor === "menor" ? "Menor é melhor" : metrica.melhor === "maior" ? "Maior é melhor" : "Informativo";
  const valores: [Mvp, number][] = [
    ["A", a],
    ["B", b],
  ];
  return (
    <article className="cartao p-4">
      <h3 className="text-sm font-semibold">{metrica.rotulo}</h3>
      <p className="mt-0.5 mb-3 text-xs" style={{ color: "var(--text-secondary)" }}>
        {direcao}
        {metrica.ajuda ? ` · ${metrica.ajuda}` : ""}
      </p>
      {valores.map(([mvp, valor]) => (
        <div key={mvp} className="group mt-1.5 grid grid-cols-[52px_1fr_auto] items-center gap-2" title={`MVP ${mvp}: ${formatar(valor, metrica.unidade)}`}>
          <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
            MVP {mvp}
          </span>
          <span className="h-3.5 overflow-hidden rounded" style={{ background: "var(--track)" }}>
            <span
              className="block h-full rounded-r transition-opacity group-hover:opacity-80"
              style={{ width: `${Math.max(2, (valor / max) * 100)}%`, background: CORES[mvp] }}
            />
          </span>
          <span className="min-w-16 text-right text-sm tabular-nums">
            {formatar(valor, metrica.unidade)}
            {melhor === mvp && (
              <span className="ml-1 rounded-full border px-1.5 text-[11px]" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                melhor
              </span>
            )}
          </span>
        </div>
      ))}
    </article>
  );
}
