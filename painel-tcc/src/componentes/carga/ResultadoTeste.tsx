import { BarrasAgrupadas } from "@/componentes/BarrasAgrupadas";
import { CartaoComparativo } from "@/componentes/CartaoComparativo";
import { GraficoLinhas } from "@/componentes/GraficoLinhas";
import type { ResultadoCarga } from "@/lib/carga-tipos";

export function ResultadoTeste({ resultado: r }: { resultado: ResultadoCarga }) {
  const pctErro = (m: "A" | "B") => Math.round((1000 * r[m].erros) / (r[m].requisicoes || 1)) / 10;
  const rotas = r.A.porRota.map((p) => p.rota);
  const n = Math.min(r.A.linhaDoTempo.length, r.B.linhaDoTempo.length);
  return (
    <div className="space-y-4">
      <h2 className="font-semibold">
        Resultado: {r.usuarios} usuários por MVP durante {r.duracaoS} s
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <CartaoComparativo metrica={{ grupo: "", chave: "p95", rotulo: "Tempo de resposta p95", melhor: "menor", unidade: " ms", ajuda: "95% das páginas abriram em até" }} a={r.A.p95Ms} b={r.B.p95Ms} />
        <CartaoComparativo metrica={{ grupo: "", chave: "media", rotulo: "Tempo médio de resposta", melhor: "menor", unidade: " ms" }} a={r.A.mediaMs} b={r.B.mediaMs} />
        <CartaoComparativo metrica={{ grupo: "", chave: "rps", rotulo: "Páginas servidas por segundo", melhor: "maior" }} a={r.A.rps} b={r.B.rps} />
        <CartaoComparativo metrica={{ grupo: "", chave: "erro", rotulo: "Requisições com erro", melhor: "menor", unidade: "%" }} a={pctErro("A")} b={pctErro("B")} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <BarrasAgrupadas
          titulo="Tempo de resposta p95 por página"
          subtitulo="Cada usuário repete: início → busca → página de uma ONG → novidades."
          categorias={rotas}
          unidade=" ms"
          valores={{ A: r.A.porRota.map((p) => p.p95Ms), B: r.B.porRota.map((p) => p.p95Ms) }}
        />
        {n > 1 && (
          <GraficoLinhas
            titulo="Tempo de resposta p95 ao longo do teste (ms)"
            unidade=" ms"
            rotulos={Array.from({ length: n }, (_, i) => `${i + 1}s`)}
            valores={{ A: r.A.linhaDoTempo.slice(0, n).map((s) => s.p95Ms), B: r.B.linhaDoTempo.slice(0, n).map((s) => s.p95Ms) }}
          />
        )}
      </div>
      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
        Total: {r.A.requisicoes} requisições no A e {r.B.requisicoes} no B. O tempo inclui a renderização no servidor e a consulta ao Supabase; o JavaScript da página não é
        executado.
      </p>
    </div>
  );
}
