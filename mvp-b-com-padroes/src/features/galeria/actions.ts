"use server";

import { revalidatePath } from "next/cache";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { falha, mensagemErroBanco, sucesso, validar, type ResultadoAcao } from "@/lib/resultado";
import { repositorioGaleria } from "./repositorio";
import { fotoSchema } from "./schemas";

export async function enviarFoto(_: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const { dados, erro } = validar(fotoSchema, formData);
  if (erro) return erro;
  const { error } = await repositorioGaleria(db).enviar(entidade.id, dados);
  if (error) return falha(mensagemErroBanco(error));
  revalidatePath("/painel/galeria");
  revalidatePath(`/${entidade.slug}`);
  return sucesso("Foto enviada.");
}

export async function excluirFoto(id: string) {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const { error } = await repositorioGaleria(db).excluir(entidade.id, id);
  if (error) return falha(mensagemErroBanco(error));
  revalidatePath("/painel/galeria");
  revalidatePath(`/${entidade.slug}`);
  return sucesso("Foto excluída.");
}
