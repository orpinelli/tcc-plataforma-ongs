import { CartaoComparativo } from "@/componentes/CartaoComparativo";
import { GraficoLinhas } from "@/componentes/GraficoLinhas";
import { Legenda } from "@/componentes/Legenda";
import { formatar, metricas, type Mvp } from "@/lib/dados";
import { listarDeploys, PROJETOS, tempoDecorrido, vercelConfigurada, type Deploy } from "@/lib/vercel";

export const revalidate = 300;

const prontos = (d: Deploy[] | null) => (d ?? []).filter((x) => x.estado === "READY" && x.duracaoBuildS !== undefined);
const mediaBuild = (d: Deploy[] | null) => {
  const lista = prontos(d);
  return lista.length ? Math.round(lista.reduce((t, x) => t + (x.duracaoBuildS ?? 0), 0) / lista.length) : 0;
};
const taxaSucesso = (d: Deploy[] | null) => {
  const finalizados = (d ?? []).filter((x) => ["READY", "ERROR"].includes(x.estado));
  return finalizados.length ? Math.round((100 * finalizados.filter((x) => x.estado === "READY").length) / finalizados.length) : 0;
};

export default async function Entrega() {
  const [a, b, painel] = await Promise.all([listarDeploys(PROJETOS.A.id), listarDeploys(PROJETOS.B.id), listarDeploys(PROJETOS.painel.id, 5)]);
  const deploys: Record<Mvp, Deploy[] | null> = { A: a, B: b };
  const bundle = metricas.bundle;
  const serie = (mvp: Mvp) => prontos(deploys[mvp]).slice(0, 15).reverse();
  const n = Math.min(serie("A").length, serie("B").length);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold">Entrega (build e deploy)</h1>
        <p className="mt-1 max-w-3xl text-sm" style={{ color: "var(--text-secondary)" }}>
          Dados da Vercel sobre os deploys de produção e o tamanho do JavaScript enviado ao navegador. Complementam a análise de
          arquitetura: mais arquivos não precisam significar build mais lento nem página mais pesada.
        </p>
        <div className="mt-3">
          <Legenda />
        </div>
      </section>

      {!vercelConfigurada() ? (
        <section className="cartao p-5 text-sm">
          <p className="font-semibold">Integração com a Vercel desativada</p>
          <p className="mt-1" style={{ color: "var(--text-secondary)" }}>
            Crie um token em vercel.com/account/tokens (somente leitura) e adicione a variável <code>VERCEL_TOKEN</code> ao projeto do painel na
            Vercel. Depois, faça um novo deploy do painel.
          </p>
        </section>
      ) : (
        <>
          <section className="grid gap-4 sm:grid-cols-3">
            {(["A", "B", "painel"] as const).map((p) => {
              const ultimo = (p === "painel" ? painel : deploys[p])?.[0];
              return (
                <div key={p} className="cartao p-4">
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    Último deploy · {PROJETOS[p].nome}
                  </p>
                  <p className="mt-1 text-2xl font-bold">{ultimo ? tempoDecorrido(ultimo.criadoEm) : "—"}</p>
                  {ultimo && (
                    <p className="mt-1 truncate text-xs" style={{ color: "var(--text-secondary)" }} title={ultimo.commit}>
                      {ultimo.estado} · {ultimo.duracaoBuildS ?? "?"} s · {ultimo.sha} {ultimo.commit}
                    </p>
                  )}
                </div>
              );
            })}
          </section>
          <section className="grid gap-3 sm:grid-cols-3">
            <CartaoComparativo
              metrica={{ grupo: "", chave: "u", rotulo: "Duração do último build", melhor: "menor", unidade: " s" }}
              a={prontos(a)[0]?.duracaoBuildS ?? 0}
              b={prontos(b)[0]?.duracaoBuildS ?? 0}
            />
            <CartaoComparativo metrica={{ grupo: "", chave: "m", rotulo: "Duração média do build (últimos 20)", melhor: "menor", unidade: " s" }} a={mediaBuild(a)} b={mediaBuild(b)} />
            <CartaoComparativo metrica={{ grupo: "", chave: "s", rotulo: "Deploys com sucesso", melhor: "maior", unidade: "%" }} a={taxaSucesso(a)} b={taxaSucesso(b)} />
          </section>
          {n > 1 && (
            <GraficoLinhas
              titulo="Duração do build nos últimos deploys (segundos)"
              unidade=" s"
              rotulos={Array.from({ length: n }, (_, i) => String(i + 1))}
              valores={{ A: serie("A").slice(-n).map((d) => d.duracaoBuildS ?? 0), B: serie("B").slice(-n).map((d) => d.duracaoBuildS ?? 0) }}
            />
          )}
        </>
      )}

      {bundle && (
        <section>
          <h2 className="mb-3 font-semibold">JavaScript enviado ao navegador (todas as páginas)</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <CartaoComparativo metrica={{ grupo: "", chave: "g", rotulo: "Tamanho comprimido (gzip)", melhor: "menor", unidade: " KB" }} a={bundle.A.kbJsGzip} b={bundle.B.kbJsGzip} />
            <CartaoComparativo metrica={{ grupo: "", chave: "k", rotulo: "Tamanho sem compressão", melhor: "menor", unidade: " KB" }} a={bundle.A.kbJs} b={bundle.B.kbJs} />
            <CartaoComparativo metrica={{ grupo: "", chave: "n", rotulo: "Arquivos JavaScript", melhor: "info" }} a={bundle.A.arquivosJs} b={bundle.B.arquivosJs} />
          </div>
          <p className="mt-2 text-xs" style={{ color: "var(--text-secondary)" }}>
            Medido no build local por <code>npm run metricas</code>. No A, as telas falam com o banco pelo navegador, o que leva a biblioteca do Supabase para
            o cliente; no B, isso fica nas Server Actions. Gerado em {new Date(metricas.geradoEm).toLocaleString("pt-BR")} ({formatar(bundle.A.kbJsGzip)} KB x{" "}
            {formatar(bundle.B.kbJsGzip)} KB).
          </p>
        </section>
      )}
    </div>
  );
}
