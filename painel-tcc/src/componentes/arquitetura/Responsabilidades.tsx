import { CORES } from "@/lib/dados";
import { RESPONSABILIDADES } from "@/lib/arquitetura";

export function Responsabilidades() {
  return (
    <div className="cartao overflow-x-auto">
      <table className="w-full min-w-[720px] text-sm">
        <thead>
          <tr className="text-left text-xs" style={{ color: "var(--text-secondary)" }}>
            <th className="w-48 p-3 font-medium">Responsabilidade</th>
            <th className="p-3 font-medium" style={{ color: CORES.A }}>
              MVP A (sem padrões)
            </th>
            <th className="p-3 font-medium" style={{ color: CORES.B }}>
              MVP B (com padrões)
            </th>
          </tr>
        </thead>
        <tbody>
          {RESPONSABILIDADES.map((r) => (
            <tr key={r.tema} className="border-t align-top" style={{ borderColor: "var(--border)" }}>
              <td className="p-3 font-medium">{r.tema}</td>
              <td className="p-3">{r.a}</td>
              <td className="p-3">{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
