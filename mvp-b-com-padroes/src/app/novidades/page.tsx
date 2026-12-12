import { ModeloConteudo } from "@/components/templates";
import { MuralContainer } from "@/features/novidades/containers/MuralContainer";

export default function Novidades() {
  return (
    <ModeloConteudo>
      <section className="mb-10">
        <h1 className="text-[clamp(32px,3vw,52px)] font-medium tracking-[-0.03em] text-tinta">Mural de novidades</h1>
        <p className="mt-2 text-apoio">O que as ONGs e os clubes de serviço têm feito, em ordem de publicação.</p>
      </section>
      <MuralContainer />
    </ModeloConteudo>
  );
}
