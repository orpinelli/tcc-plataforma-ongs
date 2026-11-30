"use server";

import { revalidatePath } from "next/cache";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { falha, mensagemErroBanco, sucesso, validar, type ResultadoAcao } from "@/lib/resultado";
import { repositorioCampanhas } from "./repositorio";
import { campanhaSchema } from "./schemas";

export async function criarCampanha(_: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const { dados, erro } = validar(campanhaSchema, formData);
  if (erro) return erro;
  const { error } = await repositorioCampanhas(db).criar(entidade.id, dados);
  if (error) return falha(mensagemErroBanco(error));
  revalidatePath("/painel/campanhas");
  revalidatePath(`/${entidade.slug}`);
  return sucesso("Campanha criada.");
}

export async function excluirCampanha(id: string) {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const { error } = await repositorioCampanhas(db).excluir(entidade.id, id);
  if (error) return falha(mensagemErroBanco(error));
  revalidatePath("/painel/campanhas");
  revalidatePath(`/${entidade.slug}`);
  return sucesso("Campanha excluída.");
}
