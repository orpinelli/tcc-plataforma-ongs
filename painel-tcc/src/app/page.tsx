import Link from "next/link";
import { Legenda } from "@/componentes/Legenda";
import { CORES, formatar, metricas, NOMES, placar, type Mvp } from "@/lib/dados";
import { obterResumo, URL_MVP } from "@/lib/monitoramento";

export const revalidate = 60;

const DESTAQUES = [
  { chave: "percentualDuplicado", rotulo: "Código duplicado", unidade: "%" },
  { chave: "cognitivaMaxima", rotulo: "Complexidade cognitiva máxima" },
  { chave: "arquivosAcessamBanco", rotulo: "Arquivos que acessam o banco" },
  { chave: "componentesReutilizados", rotulo: "Componentes reutilizados" },
];

export default async function VisaoGeral() {
  const p = placar();
  const resumo = await obterResumo();
  const visitas = (m: Mvp) => resumo?.visitas.find((v) => v.mvp === m)?.total ?? 0;

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold">MVP A x MVP B</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
          Mesmas telas, mesmo banco. Muda só a aplicação de padrões de projeto no front-end.
        </p>
        <div className="mt-3">
          <Legenda />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {(["A", "B"] as Mvp[]).map((m) => (
          <div key={m} className="cartao p-5" style={{ borderTop: `4px solid ${CORES[m]}` }}>
            <h2 className="font-semibold">{NOMES[m]}</h2>
            <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              {formatar(Number(metricas.mvps[m].arquivos))} arquivos · {formatar(Number(metricas.mvps[m].linhasCodigo))} linhas · {formatar(visitas(m))} visitas
            </p>
            {URL_MVP[m] ? (
              <a href={URL_MVP[m]} target="_blank" className="mt-3 inline-block rounded-md px-3 py-1.5 text-sm font-medium text-white" style={{ background: CORES[m] }}>
                Abrir o MVP {m}
              </a>
            ) : (
              <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
                Defina NEXT_PUBLIC_URL_MVP_{m} para mostrar o link.
              </p>
            )}
          </div>
        ))}
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="cartao p-5">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Métricas favoráveis ao MVP B</p>
          <p className="text-3xl font-bold">{p.B}</p>
        </div>
        <div className="cartao p-5">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Métricas favoráveis ao MVP A</p>
          <p className="text-3xl font-bold">{p.A}</p>
        </div>
        <div className="cartao p-5">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Empates ou informativas</p>
          <p className="text-3xl font-bold">{p.empate}</p>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Destaques</h2>
        <div className="overflow-x-auto">
          <table className="cartao w-full text-sm">
            <thead>
              <tr className="text-left" style={{ color: "var(--text-secondary)" }}>
                <th className="px-4 py-2 font-medium">Métrica</th>
                <th className="px-4 py-2 text-right font-medium">MVP A</th>
                <th className="px-4 py-2 text-right font-medium">MVP B</th>
              </tr>
            </thead>
            <tbody>
              {DESTAQUES.map((d) => (
                <tr key={d.chave} className="border-t" style={{ borderColor: "var(--border)" }}>
                  <td className="px-4 py-2">{d.rotulo}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{formatar(Number(metricas.mvps.A[d.chave]), d.unidade)}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{formatar(Number(metricas.mvps.B[d.chave]), d.unidade)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm">
          <Link href="/metricas" className="underline">
            Ver todas as métricas
          </Link>{" "}
          ·{" "}
          <Link href="/arquitetura" className="underline">
            Ver a arquitetura animada
          </Link>
        </p>
      </section>

      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
        Métricas de código geradas em {new Date(metricas.geradoEm).toLocaleString("pt-BR")}. Dados de uso atualizados a cada minuto.
      </p>
    </div>
  );
}
