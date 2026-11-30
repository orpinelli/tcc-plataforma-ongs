"use server";

import { revalidatePath } from "next/cache";
import { exigirAdmin } from "@/features/auth/sessao";
import { repositorioEntidades } from "@/features/entidades/repositorio";
import type { StatusEntidade } from "@/features/entidades/modelo";
import { createClient } from "@/lib/supabase/server";
import { falha, mensagemErroBanco, sucesso } from "@/lib/resultado";

export async function alterarStatusEntidade(id: string, status: StatusEntidade) {
  await exigirAdmin();
  const { error } = await repositorioEntidades(await createClient()).alterarStatus(id, status);
  if (error) return falha(mensagemErroBanco(error));
  revalidatePath("/", "layout");
  return sucesso(status === "aprovada" ? "Entidade aprovada." : "Entidade rejeitada.");
}
