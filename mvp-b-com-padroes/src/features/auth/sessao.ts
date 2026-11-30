import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Papel = "admin" | "entidade";
export type UsuarioAtual = { id: string; email: string; nome: string; papel: Papel };

/**
 * Camada de acesso à sessão (Data Access Layer).
 * cache() evita consultar o Supabase mais de uma vez na mesma requisição.
 */
export const obterUsuarioAtual = cache(async (): Promise<UsuarioAtual | null> => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: perfil } = await supabase.from("perfis").select("nome, papel").eq("id", user.id).single();
  return { id: user.id, email: user.email ?? "", nome: perfil?.nome ?? "", papel: (perfil?.papel as Papel) ?? "entidade" };
});

export async function exigirUsuario() {
  const usuario = await obterUsuarioAtual();
  if (!usuario) redirect("/entrar");
  return usuario;
}

export async function exigirAdmin() {
  const usuario = await exigirUsuario();
  if (usuario.papel !== "admin") redirect("/painel");
  return usuario;
}
