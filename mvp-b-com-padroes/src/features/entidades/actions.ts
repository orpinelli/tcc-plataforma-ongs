"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { reindexarEntidade } from "@/features/assistente/indexador";
import { exigirUsuario } from "@/features/auth/sessao";
import { falha, mensagemErroBanco, sucesso, validar, type ResultadoAcao } from "@/lib/resultado";
import { entidadeSchema } from "./schemas";
import { repositorioEntidades } from "./repositorio";

/** Cria a entidade do usuário ou atualiza a existente. */
export async function salvarEntidade(_: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const usuario = await exigirUsuario();
  const { dados, erro } = validar(entidadeSchema, formData);
  if (erro) return erro;

  const db = await createClient();
  const repo = repositorioEntidades(db);
  const existente = await repo.buscarDoDono(usuario.id);
  const { error } = existente ? await repo.atualizar(existente.id, dados) : await repo.criar(usuario.id, dados);
  if (error) return falha(mensagemErroBanco(error));

  const salva = existente ?? (await repo.buscarDoDono(usuario.id));
  if (salva && dados.logo && dados.logo.size > 0) {
    const { error: erroLogo } = await repo.definirLogo(salva.id, dados.logo);
    if (erroLogo) return falha("Erro ao enviar o logo: " + erroLogo.message);
  }
  if (salva) await reindexarEntidade(db, salva.id);

  revalidatePath("/", "layout");
  return sucesso(existente ? "Dados salvos com sucesso." : "Cadastro enviado para aprovação.");
}
