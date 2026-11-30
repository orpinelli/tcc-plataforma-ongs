import { ModeloConteudo } from "@/components/templates";
import { Assistente } from "@/features/assistente/components/Assistente";
import { ListaEntidadesContainer } from "@/features/entidades/containers/ListaEntidadesContainer";

export default function Entidades() {
  return (
    <ModeloConteudo>
      <section className="mb-10">
        <h1 className="text-[clamp(32px,3vw,52px)] font-medium tracking-[-0.03em] text-tinta">Encontre uma causa para apoiar</h1>
        <p className="mt-2 text-apoio">Veja o que cada entidade precisa e como os recursos recebidos estão sendo usados.</p>
      </section>
      <Assistente />
      <ListaEntidadesContainer />
    </ModeloConteudo>
  );
}
