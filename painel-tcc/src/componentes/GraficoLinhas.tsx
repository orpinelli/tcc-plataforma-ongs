import { CORES, formatar, type Mvp } from "@/lib/dados";

type Props = { titulo: string; rotulos: string[]; valores: Record<Mvp, number[]>; unidade?: string };

/** Linhas A x B ao longo de uma sequência (commits, deploys). Valor final rotulado na ponta. */
export function GraficoLinhas({ titulo, rotulos, valores, unidade = "" }: Props) {
  const largura = 520;
  const altura = 200;
  const m = { esq: 40, dir: 64, topo: 12, base: 26 };
  const todos = [...valores.A, ...valores.B];
  const max = Math.max(...todos, 1);
  const x = (i: number) => m.esq + (rotulos.length === 1 ? 0 : (i / (rotulos.length - 1)) * (largura - m.esq - m.dir));
  const y = (v: number) => altura - m.base - (v / max) * (altura - m.topo - m.base);
  const passo = Math.ceil(rotulos.length / 8);

  return (
    <figure className="cartao p-4">
      <figcaption className="mb-2 text-sm font-semibold">{titulo}</figcaption>
      <svg viewBox={`0 0 ${largura} ${altura}`} className="w-full" role="img" aria-label={titulo}>
        {[0, max / 2, max].map((v) => (
          <g key={v}>
            <line x1={m.esq} x2={largura - m.dir} y1={y(v)} y2={y(v)} stroke="var(--border)" />
            <text x={m.esq - 6} y={y(v) + 4} fontSize={10} textAnchor="end" fill="var(--text-secondary)">
              {formatar(Math.round(v * 10) / 10)}
            </text>
          </g>
        ))}
        {rotulos.map((r, i) =>
          i % passo === 0 || i === rotulos.length - 1 ? (
            <text key={r + i} x={x(i)} y={altura - 8} fontSize={10} textAnchor="middle" fill="var(--text-secondary)">
              {r}
            </text>
          ) : null,
        )}
        {(["A", "B"] as Mvp[]).map((mvp) => {
          const v = valores[mvp];
          const ultimo = v.length - 1;
          // Quando os dois valores finais ficam próximos, afasta os rótulos para não se sobreporem.
          const yA = y(valores.A[valores.A.length - 1] ?? 0);
          const yB = y(valores.B[valores.B.length - 1] ?? 0);
          const sobra = Math.max(0, 14 - Math.abs(yA - yB)) / 2;
          const desvio = mvp === "A" ? (yA <= yB ? -sobra : sobra) : yB < yA ? -sobra : sobra;
          return (
            <g key={mvp}>
              <polyline points={v.map((val, i) => `${x(i)},${y(val)}`).join(" ")} fill="none" stroke={CORES[mvp]} strokeWidth={2} />
              {v.map((val, i) => (
                <circle key={i} cx={x(i)} cy={y(val)} r={4} fill={CORES[mvp]} stroke="var(--surface-1)" strokeWidth={2}>
                  <title>{`MVP ${mvp} · ${rotulos[i]}: ${formatar(val, unidade)}`}</title>
                </circle>
              ))}
              {ultimo >= 0 && (
                <text x={x(ultimo) + 8} y={y(v[ultimo]) + 4 + desvio} fontSize={11} fill="var(--text-primary)">
                  {`${mvp}: ${formatar(v[ultimo], unidade)}`}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
