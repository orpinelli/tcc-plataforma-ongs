import { CORES, formatar, metricas, type Mvp } from "@/lib/dados";
import { ficha } from "@/lib/arquitetura";

const ORGANIZACAO: Record<Mvp, { titulo: string; resumo: string }> = {
  A: { titulo: "Organizado por página", resumo: "Cada tela é um arquivo que faz tudo: busca, valida, calcula e desenha." },
  B: { titulo: "Organizado por camada e funcionalidade", resumo: "Cada funcionalidade tem sua pasta, e cada arquivo tem uma responsabilidade." },
};

export function FichaTecnica() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {(["A", "B"] as Mvp[]).map((mvp) => {
        const m = metricas.mvps[mvp];
        const f = ficha(m);
        const linhas: [string, string | number][] = [
          ["Arquivos", m.arquivos],
          ["Linhas de código", formatar(Number(m.linhasCodigo))],
          ["Média de linhas por arquivo", m.mediaLinhasArquivo],
          ["Maior arquivo", `${m.maiorArquivoNome} (${m.maiorArquivo})`],
          ["Componentes que rodam no navegador", f.clientes],
          ["Arquivos que acessam o banco", f.acessamBanco.length],
          ["Dependências por arquivo (média)", m.mediaDependencias],
          ["Componentes reutilizados (2+ usos)", m.componentesReutilizados],
          ["Código duplicado", `${m.percentualDuplicado}%`],
        ];
        return (
          <div key={mvp} className="cartao p-5" style={{ borderTop: `4px solid ${CORES[mvp]}` }}>
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: CORES[mvp] }}>
              MVP {mvp}
            </p>
            <h3 className="mt-1 font-semibold">{ORGANIZACAO[mvp].titulo}</h3>
            <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              {ORGANIZACAO[mvp].resumo}
            </p>
            <dl className="mt-4 divide-y text-sm" style={{ borderColor: "var(--border)" }}>
              {linhas.map(([rotulo, valor]) => (
                <div key={rotulo} className="flex justify-between gap-4 py-1.5" style={{ borderColor: "var(--border)" }}>
                  <dt style={{ color: "var(--text-secondary)" }}>{rotulo}</dt>
                  <dd className="text-right font-medium tabular-nums">{valor}</dd>
                </div>
              ))}
            </dl>
            <details className="mt-3 text-xs">
              <summary className="cursor-pointer" style={{ color: "var(--text-secondary)" }}>
                Ver os {f.acessamBanco.length} arquivos que acessam o banco
              </summary>
              <ul className="mt-2 space-y-0.5 font-mono">
                {f.acessamBanco.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </details>
          </div>
        );
      })}
    </div>
  );
}
