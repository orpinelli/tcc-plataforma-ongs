import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { exigirUsuario } from "@/features/auth/sessao";
import { repositorioEntidades } from "./repositorio";

/** Garante que o usuário está logado e possui uma entidade. Usado pelas páginas e ações do painel. */
export async function exigirEntidadeDoUsuario() {
  const usuario = await exigirUsuario();
  const db = await createClient();
  const entidade = await repositorioEntidades(db).buscarDoDono(usuario.id);
  if (!entidade) redirect("/painel");
  return { usuario, entidade, db };
}
