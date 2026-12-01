import { CORES, formatar, metricas } from "@/lib/dados";
import { resumoCamadasB } from "@/lib/arquitetura";

export function CamadasB() {
  const camadas = resumoCamadasB(metricas.mvps.B.listaArquivos);
  const maior = Math.max(...camadas.map((c) => c.linhas), 1);
  return (
    <div className="cartao overflow-x-auto">
      <table className="w-full min-w-[760px] text-sm">
        <thead>
          <tr className="text-left text-xs" style={{ color: "var(--text-secondary)" }}>
            <th className="p-3 font-medium">Camada</th>
            <th className="p-3 font-medium">Padrão</th>
            <th className="p-3 font-medium">Papel</th>
            <th className="p-3 text-right font-medium">Arquivos</th>
            <th className="w-40 p-3 font-medium">Linhas</th>
          </tr>
        </thead>
        <tbody>
          {camadas.map((c) => (
            <tr key={c.camada} className="border-t align-top" style={{ borderColor: "var(--border)" }}>
              <td className="p-3 font-medium">{c.camada}</td>
              <td className="p-3 whitespace-nowrap">{c.padrao}</td>
              <td className="p-3">
                {c.papel}
                {c.exemplo && (
                  <span className="mt-1 block font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
                    ex.: {c.exemplo}
                  </span>
                )}
              </td>
              <td className="p-3 text-right tabular-nums">{c.qtd}</td>
              <td className="p-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 flex-1 overflow-hidden rounded" style={{ background: "var(--track)" }}>
                    <span className="block h-full rounded-r" style={{ width: `${(c.linhas / maior) * 100}%`, background: CORES.B }} />
                  </span>
                  <span className="w-12 text-right text-xs tabular-nums">{formatar(c.linhas)}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
