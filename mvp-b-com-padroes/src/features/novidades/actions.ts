"use server";

import { revalidatePath } from "next/cache";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { falha, mensagemErroBanco, sucesso, validar, type ResultadoAcao } from "@/lib/resultado";
import { repositorioNovidades } from "./repositorio";
import { novidadeSchema } from "./schemas";

function revalidar(slug: string) {
  revalidatePath("/painel/novidades");
  revalidatePath("/novidades");
  revalidatePath(`/${slug}`);
}

export async function publicarNovidade(_: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const { dados, erro } = validar(novidadeSchema, formData);
  if (erro) return erro;
  const { error } = await repositorioNovidades(db).criar(entidade.id, dados);
  if (error) return falha(mensagemErroBanco(error));
  revalidar(entidade.slug);
  return sucesso("Novidade publicada.");
}

export async function excluirNovidade(id: string) {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const { error } = await repositorioNovidades(db).excluir(entidade.id, id);
  if (error) return falha(mensagemErroBanco(error));
  revalidar(entidade.slug);
  return sucesso("Novidade excluída.");
}
