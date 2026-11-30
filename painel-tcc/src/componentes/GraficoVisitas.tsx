import { CORES, type Mvp } from "@/lib/dados";

type Ponto = { mvp: Mvp; dia: string; total: number };

/** Linhas de visitas por dia (últimos 30 dias), uma por MVP. */
export function GraficoVisitas({ pontos }: { pontos: Ponto[] }) {
  const dias = [...new Set(pontos.map((p) => p.dia))].sort();
  if (dias.length === 0) return <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Ainda sem visitas registradas.</p>;
  const largura = 720;
  const altura = 220;
  const margem = { esq: 36, dir: 12, topo: 12, base: 28 };
  const max = Math.max(...pontos.map((p) => p.total), 1);
  const x = (i: number) => margem.esq + (dias.length === 1 ? (largura - margem.esq - margem.dir) / 2 : (i / (dias.length - 1)) * (largura - margem.esq - margem.dir));
  const y = (v: number) => altura - margem.base - (v / max) * (altura - margem.topo - margem.base);
  const serie = (mvp: Mvp) => dias.map((d, i) => ({ i, d, v: pontos.find((p) => p.mvp === mvp && p.dia === d)?.total ?? 0 }));
  const marcas = [0, Math.round(max / 2), max];

  return (
    <svg viewBox={`0 0 ${largura} ${altura}`} className="w-full" role="img" aria-label="Visitas por dia">
      {marcas.map((m) => (
        <g key={m}>
          <line x1={margem.esq} x2={largura - margem.dir} y1={y(m)} y2={y(m)} stroke="var(--border)" />
          <text x={margem.esq - 6} y={y(m) + 4} fontSize={10} textAnchor="end" fill="var(--text-secondary)">
            {m}
          </text>
        </g>
      ))}
      {[0, dias.length - 1].map((i) => (
        <text key={i} x={x(i)} y={altura - 8} fontSize={10} textAnchor="middle" fill="var(--text-secondary)">
          {dias[i].slice(5).split("-").reverse().join("/")}
        </text>
      ))}
      {(["A", "B"] as Mvp[]).map((mvp) => {
        const s = serie(mvp);
        return (
          <g key={mvp}>
            <polyline points={s.map((p) => `${x(p.i)},${y(p.v)}`).join(" ")} fill="none" stroke={CORES[mvp]} strokeWidth={2} />
            {s.map((p) => (
              <circle key={p.d} cx={x(p.i)} cy={y(p.v)} r={4} fill={CORES[mvp]} stroke="var(--surface-1)" strokeWidth={2}>
                <title>{`MVP ${mvp} · ${p.d.split("-").reverse().join("/")}: ${p.v} visitas`}</title>
              </circle>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
