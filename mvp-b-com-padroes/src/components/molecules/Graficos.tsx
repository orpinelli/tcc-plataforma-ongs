import { formatarMoeda } from "@/lib/formatadores";

type Ponto = { rotulo: string; valor: number };
type Props = { titulo: string; pontos: Ponto[] };

/** Proporção em % do maior valor, com um mínimo visível. */
const proporcao = (valor: number, maior: number, escala = 100) => Math.max(2, Math.round((valor / maior) * escala));
const maiorValor = (pontos: Ponto[]) => Math.max(0, ...pontos.map((p) => p.valor));
const dica = (p: Ponto) => `${p.rotulo}: ${formatarMoeda(p.valor)}`;

function Moldura({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-borda bg-white p-5">
      <h3 className="text-sm font-medium text-tinta">{titulo}</h3>
      {children}
    </div>
  );
}

/** Barras horizontais com rótulo e valor (uma série, cor única). */
export function GraficoBarrasHorizontais({ titulo, pontos }: Props) {
  const maior = maiorValor(pontos);
  return (
    <Moldura titulo={titulo}>
      <div className="mt-4 space-y-3">
        {pontos.map((p) => (
          <div key={p.rotulo} title={dica(p)}>
            <div className="flex justify-between text-xs text-apoio">
              <span>{p.rotulo}</span>
              <span>{formatarMoeda(p.valor)}</span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-fundo">
              <div className="h-full rounded-full bg-tinta" style={{ width: `${proporcao(p.valor, maior)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Moldura>
  );
}

/** Colunas verticais ao longo do tempo. */
export function GraficoColunas({ titulo, pontos }: Props) {
  const maior = maiorValor(pontos);
  return (
    <Moldura titulo={titulo}>
      <div className="mt-4 flex h-40 items-end gap-2">
        {pontos.map((p) => (
          <div key={p.rotulo} className="flex h-full flex-1 flex-col items-center justify-end gap-1" title={dica(p)}>
            <div className="w-full max-w-10 rounded-t-md bg-tinta" style={{ height: `${proporcao(p.valor, maior, 85)}%` }} />
            <span className="text-[11px] text-suave">{p.rotulo}</span>
          </div>
        ))}
      </div>
    </Moldura>
  );
}
