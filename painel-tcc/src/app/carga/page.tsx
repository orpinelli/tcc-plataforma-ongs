import { Simulador } from "@/componentes/carga/Simulador";
import { Legenda } from "@/componentes/Legenda";
import { listarTestes } from "@/lib/carga";

export const dynamic = "force-dynamic";

export default async function Carga() {
  const testes = await listarTestes(10);
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold">Teste de carga</h1>
        <p className="mt-1 max-w-3xl text-sm" style={{ color: "var(--text-secondary)" }}>
          Simula pessoas navegando nos dois MVPs ao mesmo tempo, com a mesma carga, e mede o tempo de resposta de cada página. Os usuários
          simulados só leem páginas: nada é gravado nos sites e as visitas não entram no Uso real.
        </p>
        <div className="mt-3">
          <Legenda />
        </div>
      </section>

      <Simulador ultimo={testes[0]?.resultado ?? null} />

      <section>
        <h2 className="mb-3 font-semibold">Histórico</h2>
        {testes.length === 0 ? (
          <p className="text-sm">Nenhum teste rodado ainda.</p>
        ) : (
          <div className="cartao overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="text-left text-xs" style={{ color: "var(--text-secondary)" }}>
                  <th className="p-3 font-medium">Quando</th>
                  <th className="p-3 font-medium">Usuários</th>
                  <th className="p-3 font-medium">Duração</th>
                  <th className="p-3 text-right font-medium">p95 A / B</th>
                  <th className="p-3 text-right font-medium">Páginas/s A / B</th>
                  <th className="p-3 text-right font-medium">Erros A / B</th>
                </tr>
              </thead>
              <tbody>
                {testes.map((t) => (
                  <tr key={t.id} className="border-t" style={{ borderColor: "var(--border)" }}>
                    <td className="p-3">{new Date(t.criado_em).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" })}</td>
                    <td className="p-3">{t.usuarios}</td>
                    <td className="p-3">{t.duracao_s} s</td>
                    <td className="p-3 text-right tabular-nums">
                      {t.resultado.A.p95Ms} / {t.resultado.B.p95Ms} ms
                    </td>
                    <td className="p-3 text-right tabular-nums">
                      {t.resultado.A.rps} / {t.resultado.B.rps}
                    </td>
                    <td className="p-3 text-right tabular-nums">
                      {t.resultado.A.erros} / {t.resultado.B.erros}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
