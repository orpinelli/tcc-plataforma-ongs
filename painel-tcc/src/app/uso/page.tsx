import { BarrasAgrupadas } from "@/componentes/BarrasAgrupadas";
import { CartaoComparativo } from "@/componentes/CartaoComparativo";
import { GraficoVisitas } from "@/componentes/GraficoVisitas";
import { Legenda } from "@/componentes/Legenda";
import { formatar, type Mvp } from "@/lib/dados";
import { obterResumo } from "@/lib/monitoramento";

export const revalidate = 60;

/** Limites oficiais do Google para Web Vitals (bom / ruim). */
const LIMITES: Record<string, { bom: number; ruim: number; unidade: string; nome: string }> = {
  LCP: { bom: 2500, ruim: 4000, unidade: " ms", nome: "Maior conteúdo visível (LCP)" },
  INP: { bom: 200, ruim: 500, unidade: " ms", nome: "Resposta à interação (INP)" },
  CLS: { bom: 0.1, ruim: 0.25, unidade: "", nome: "Estabilidade visual (CLS)" },
  FCP: { bom: 1800, ruim: 3000, unidade: " ms", nome: "Primeiro conteúdo (FCP)" },
  TTFB: { bom: 800, ruim: 1800, unidade: " ms", nome: "Resposta do servidor (TTFB)" },
};

const situacao = (metrica: string, valor?: number) => {
  const l = LIMITES[metrica];
  if (!l || valor === undefined) return "—";
  return valor <= l.bom ? "✓ Bom" : valor <= l.ruim ? "! Precisa melhorar" : "✕ Ruim";
};

export default async function Uso() {
  const resumo = await obterResumo();
  if (!resumo) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Uso real</h1>
        <p className="mt-2 text-sm">Configure NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY para ver os dados.</p>
      </div>
    );
  }
  const vital = (m: Mvp, nome: string) => resumo.webVitals.find((w) => w.mvp === m && w.metrica === nome);
  const assist = (m: Mvp) => resumo.assistente?.find((a) => a.mvp === m);
  const rotas = [...new Set((resumo.carregamento ?? []).map((c) => c.rota))];
  const carregamento = (m: Mvp, rota: string) => resumo.carregamento?.find((c) => c.mvp === m && c.rota === rota);
  const funil = (m: Mvp) => resumo.doacoes?.find((d) => d.mvp === m);
  const etapas = [
    { chave: "inicio", rotulo: "Abriu a doação" },
    { chave: "metodo", rotulo: "Escolheu Pix ou cartão" },
    { chave: "concluida", rotulo: "Concluiu a simulação" },
  ] as const;
  const conversao = (m: Mvp) => {
    const f = funil(m);
    return f && f.inicio ? Math.round((100 * f.concluida) / f.inicio) : 0;
  };

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold">Uso real</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
          Dados coletados dos MVPs publicados. Atualizado em {new Date(resumo.geradoEm).toLocaleString("pt-BR")}.
        </p>
        <div className="mt-3">
          <Legenda />
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-4">
        {[
          ["Entidades aprovadas", resumo.banco.entidadesAprovadas],
          ["Necessidades", resumo.banco.necessidades],
          ["Registros de prestação de contas", resumo.banco.prestacoes],
          ["Trechos no assistente (RAG)", resumo.banco.documentosRag ?? 0],
          ["Campanhas", resumo.banco.campanhas ?? 0],
          ["Novidades publicadas", resumo.banco.novidades ?? 0],
          ["Fotos na galeria", resumo.banco.fotos ?? 0],
          ["Doações simuladas concluídas", (resumo.doacoes ?? []).reduce((t, d) => t + d.concluida, 0)],
        ].map(([rotulo, valor]) => (
          <div key={rotulo} className="cartao p-4">
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {rotulo}
            </p>
            <p className="text-2xl font-bold">{formatar(Number(valor))}</p>
          </div>
        ))}
      </section>

      <section className="cartao p-5">
        <h2 className="mb-2 font-semibold">Visitas por dia (30 dias)</h2>
        <GraficoVisitas pontos={resumo.visitasPorDia} />
      </section>

      {rotas.length > 0 && (
        <BarrasAgrupadas
          titulo="Tempo de carregamento por página (mediana, primeiro acesso)"
          subtitulo="Do pedido da página até o fim do carregamento, medido no navegador do visitante (Navigation Timing)."
          categorias={rotas}
          unidade=" ms"
          valores={{ A: rotas.map((r) => carregamento("A", r)?.mediana_ms ?? 0), B: rotas.map((r) => carregamento("B", r)?.mediana_ms ?? 0) }}
        />
      )}

      <section className="grid gap-4 md:grid-cols-2">
        <BarrasAgrupadas
          titulo="Funil da doação simulada"
          subtitulo="Quantas vezes cada etapa foi alcançada."
          categorias={etapas.map((e) => e.rotulo)}
          valores={{ A: etapas.map((e) => funil("A")?.[e.chave] ?? 0), B: etapas.map((e) => funil("B")?.[e.chave] ?? 0) }}
        />
        <div className="space-y-3">
          <CartaoComparativo metrica={{ grupo: "", chave: "c", rotulo: "Conversão (concluiu ÷ abriu)", melhor: "maior", unidade: "%" }} a={conversao("A")} b={conversao("B")} />
          <CartaoComparativo metrica={{ grupo: "", chave: "p", rotulo: "Concluídas via Pix", melhor: "info" }} a={funil("A")?.pix ?? 0} b={funil("B")?.pix ?? 0} />
          <CartaoComparativo metrica={{ grupo: "", chave: "k", rotulo: "Concluídas via cartão", melhor: "info" }} a={funil("A")?.cartao ?? 0} b={funil("B")?.cartao ?? 0} />
        </div>
      </section>

      <section>
        <h2 className="mb-1 font-semibold">Desempenho percebido (Web Vitals, percentil 75)</h2>
        <p className="mb-3 text-xs" style={{ color: "var(--text-secondary)" }}>
          Medido no navegador de cada visitante. Complementar ao estudo: os padrões não visam desempenho.
        </p>
        <table className="cartao w-full text-sm">
          <thead>
            <tr className="text-left" style={{ color: "var(--text-secondary)" }}>
              <th className="px-3 py-2 font-medium">Métrica</th>
              <th className="px-3 py-2 text-right font-medium">MVP A</th>
              <th className="px-3 py-2 font-medium" />
              <th className="px-3 py-2 text-right font-medium">MVP B</th>
              <th className="px-3 py-2 font-medium" />
              <th className="px-3 py-2 text-right font-medium">Amostras (A / B)</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(LIMITES).map(([chave, l]) => {
              const a = vital("A", chave);
              const b = vital("B", chave);
              return (
                <tr key={chave} className="border-t" style={{ borderColor: "var(--border)" }}>
                  <td className="px-3 py-2">{l.nome}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{a ? formatar(a.p75, l.unidade) : "—"}</td>
                  <td className="px-3 py-2 text-xs">{situacao(chave, a?.p75)}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{b ? formatar(b.p75, l.unidade) : "—"}</td>
                  <td className="px-3 py-2 text-xs">{situacao(chave, b?.p75)}</td>
                  <td className="px-3 py-2 text-right tabular-nums" style={{ color: "var(--text-secondary)" }}>
                    {a?.amostras ?? 0} / {b?.amostras ?? 0}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section>
        <h2 className="mb-3 font-semibold">Assistente com IA (RAG)</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <CartaoComparativo metrica={{ grupo: "", chave: "p", rotulo: "Perguntas feitas", melhor: "info" }} a={assist("A")?.perguntas ?? 0} b={assist("B")?.perguntas ?? 0} />
          <CartaoComparativo
            metrica={{ grupo: "", chave: "d", rotulo: "Tempo médio de resposta", melhor: "menor", unidade: " ms" }}
            a={assist("A")?.duracao_media_ms ?? 0}
            b={assist("B")?.duracao_media_ms ?? 0}
          />
          <CartaoComparativo
            metrica={{ grupo: "", chave: "s", rotulo: "Respostas sem erro", melhor: "maior", unidade: "%" }}
            a={assist("A")?.taxa_sucesso ?? 0}
            b={assist("B")?.taxa_sucesso ?? 0}
          />
        </div>
      </section>
    </div>
  );
}
