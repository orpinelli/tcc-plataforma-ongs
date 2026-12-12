import { ModeloConteudo } from "@/components/templates";
import { ListaSeguindo } from "@/features/seguir/components/ListaSeguindo";

export default function Seguindo() {
  return (
    <ModeloConteudo>
      <section className="mb-10">
        <h1 className="text-[clamp(32px,3vw,52px)] font-medium tracking-[-0.03em] text-tinta">Organizações que você segue</h1>
        <p className="mt-2 text-apoio">A lista fica salva apenas neste navegador.</p>
      </section>
      <ListaSeguindo />
    </ModeloConteudo>
  );
}
