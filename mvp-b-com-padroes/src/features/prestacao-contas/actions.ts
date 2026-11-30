"use server";

import { revalidatePath } from "next/cache";
import { reindexarEntidade } from "@/features/assistente/indexador";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { falha, mensagemErroBanco, sucesso, validar, type ResultadoAcao } from "@/lib/resultado";
import { repositorioPrestacoes } from "./repositorio";
import { prestacaoSchema } from "./schemas";

export async function criarPrestacao(_: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const { dados, erro } = validar(prestacaoSchema, formData);
  if (erro) return erro;
  const { error } = await repositorioPrestacoes(db).criar(entidade.id, dados);
  if (error) return falha(mensagemErroBanco(error));
  await reindexarEntidade(db, entidade.id);
  revalidatePath("/painel", "layout");
  revalidatePath(`/${entidade.slug}`);
  return sucesso("Gasto registrado.");
}

export async function excluirPrestacao(id: string) {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const { error } = await repositorioPrestacoes(db).excluir(entidade.id, id);
  if (error) return falha(mensagemErroBanco(error));
  await reindexarEntidade(db, entidade.id);
  revalidatePath("/painel", "layout");
  revalidatePath(`/${entidade.slug}`);
  return sucesso("Registro excluído.");
}
