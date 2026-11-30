import { createClient } from "@/lib/supabase/server";
import { ListaNovidades } from "../components/ListaNovidades";
import { repositorioNovidades } from "../repositorio";

export async function MuralContainer() {
  const novidades = await repositorioNovidades(await createClient()).listarRecentes();
  return <ListaNovidades novidades={novidades} mensagemVazia="Nenhuma novidade publicada ainda." className="mx-auto max-w-2xl" />;
}
