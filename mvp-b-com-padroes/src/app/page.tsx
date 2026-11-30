import { Assistente } from "@/features/assistente/components/Assistente";
import { ListaEntidadesContainer } from "@/features/entidades/containers/ListaEntidadesContainer";

export default function Home() {
  return (
    <div>
      <section className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Encontre uma causa para apoiar</h1>
        <p className="mt-2 text-gray-600">Veja o que cada entidade precisa e como os recursos recebidos estão sendo usados.</p>
      </section>
      <Assistente />
      <ListaEntidadesContainer />
    </div>
  );
}
