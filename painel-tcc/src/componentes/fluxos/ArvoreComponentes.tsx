import { CORES, type Mvp } from "@/lib/dados";
import { ARVORE_PAGINA_ONG, TIPOS, type NoArvore } from "@/lib/fluxos";

const contar = (n: NoArvore): number => 1 + (n.filhos ?? []).reduce((t, f) => t + contar(f), 0);
const profundidade = (n: NoArvore): number => 1 + Math.max(0, ...(n.filhos ?? []).map(profundidade));

/** Um nível da árvore; cada nível aparece com um pequeno atraso (animação CSS). */
function Ramo({ no, nivel }: { no: NoArvore; nivel: number }) {
  const cor = TIPOS[no.tipo].cor;
  return (
    <li className="relative pl-5" style={{ animation: `surgir .45s ease-out ${nivel * 0.18}s both` }}>
      <span className="absolute top-0 left-0 h-4 w-4 rounded-bl border-b border-l" style={{ borderColor: "#c3c9cf" }} />
      <span className="inline-flex items-center gap-2 rounded-md border bg-white px-2 py-1 text-xs" style={{ borderColor: cor, borderLeftWidth: 4 }}>
        <span className="font-mono font-medium">{no.nome}</span>
        {no.nota && <span style={{ color: "var(--text-secondary)" }}>{no.nota}</span>}
      </span>
      {no.filhos && (
        <ul className="mt-1.5 ml-2 space-y-1.5 border-l" style={{ borderColor: "#e3e6e9" }}>
          {no.filhos.map((f) => (
            <Ramo key={f.nome} no={f} nivel={nivel + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

export function ArvoreComponentes() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {(["A", "B"] as Mvp[]).map((mvp) => {
        const raiz = ARVORE_PAGINA_ONG[mvp];
        return (
          <div key={mvp} className="cartao p-5" style={{ borderTop: `4px solid ${CORES[mvp]}` }}>
            <p className="text-sm font-semibold">
              MVP {mvp} · {contar(raiz)} peças em {profundidade(raiz)} níveis
            </p>
            <ul className="mt-3 space-y-1.5">
              <Ramo no={raiz} nivel={0} />
            </ul>
          </div>
        );
      })}
    </div>
  );
}
