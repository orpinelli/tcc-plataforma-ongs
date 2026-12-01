import { ArvoreComponentes } from "@/componentes/fluxos/ArvoreComponentes";
import { ExploradorFluxos } from "@/componentes/fluxos/ExploradorFluxos";
import { LinhaDoTempo } from "@/componentes/fluxos/LinhaDoTempo";

export default function Fluxos() {
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-2xl font-bold">Fluxos do front-end</h1>
        <p className="mt-1 max-w-3xl text-sm" style={{ color: "var(--text-secondary)" }}>
          O caminho de cada ação, do clique até o banco, peça por peça: componente, hook, Server Action, validação e repositório. Os nomes são
          os arquivos reais de cada MVP.
        </p>
      </section>

      <section>
        <h2 className="font-semibold">Fluxograma animado</h2>
        <p className="mb-3 text-sm" style={{ color: "var(--text-secondary)" }}>
          Escolha uma funcionalidade. O ponto percorre as setas na ordem; use as setas ← → para ir passo a passo.
        </p>
        <ExploradorFluxos />
      </section>

      <section>
        <h2 className="font-semibold">Organograma: componentes da página da ONG</h2>
        <p className="mb-3 text-sm" style={{ color: "var(--text-secondary)" }}>
          A mesma tela, montada de formas diferentes. No A, um arquivo grande com três filhos; no B, uma árvore de peças pequenas e reutilizáveis.
        </p>
        <ArvoreComponentes />
      </section>

      <section>
        <h2 className="font-semibold">Linha do tempo do desenvolvimento</h2>
        <p className="mb-3 text-sm" style={{ color: "var(--text-secondary)" }}>
          Cada experimento de escalabilidade, na ordem em que foi feito, com os arquivos alterados em cada MVP.
        </p>
        <LinhaDoTempo />
      </section>
    </div>
  );
}
