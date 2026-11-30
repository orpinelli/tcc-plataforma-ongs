import { createClient } from "@/lib/supabase/server";
import { ListaEntidades } from "../components/ListaEntidades";
import { repositorioEntidades } from "../repositorio";

/** Container: busca os dados no servidor e entrega ao componente de apresentação. */
export async function ListaEntidadesContainer() {
  const entidades = await repositorioEntidades(await createClient()).listarAprovadas();
  return <ListaEntidades entidades={entidades} />;
}
