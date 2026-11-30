"use server";

import type { SupabaseClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { reindexarEntidade } from "@/features/assistente/indexador";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import type { Entidade } from "@/features/entidades/modelo";
import { falha, mensagemErroBanco, sucesso, validar, type ResultadoAcao } from "@/lib/resultado";
import type { Necessidade } from "./modelo";
import { repositorioNecessidades } from "./repositorio";
import { arrecadadoSchema, necessidadeSchema } from "./schemas";

/** Toda ação: 1) confere o dono, 2) valida, 3) grava pelo repository, 4) atualiza o assistente e as telas. */
async function contexto() {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  return { entidade, repo: repositorioNecessidades(db), finalizar: (mensagem: string) => concluir(entidade, db, mensagem) };
}

async function concluir(entidade: Entidade, db: SupabaseClient, mensagem: string) {
  await reindexarEntidade(db, entidade.id);
  revalidatePath("/painel", "layout");
  revalidatePath(`/${entidade.slug}`);
  return sucesso(mensagem);
}

export async function criarNecessidade(_: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { entidade, repo, finalizar } = await contexto();
  const { dados, erro } = validar(necessidadeSchema, formData);
  if (erro) return erro;
  const { error } = await repo.criar(entidade.id, dados);
  return error ? falha(mensagemErroBanco(error)) : finalizar("Necessidade adicionada.");
}

export async function atualizarArrecadado(necessidade: Pick<Necessidade, "id" | "meta">, _: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { entidade, repo, finalizar } = await contexto();
  const { dados, erro } = validar(arrecadadoSchema, formData);
  if (erro) return erro;
  const status = dados.arrecadado >= necessidade.meta ? "concluida" : "aberta";
  const { error } = await repo.atualizar(entidade.id, necessidade.id, { arrecadado: dados.arrecadado, status });
  return error ? falha(mensagemErroBanco(error)) : finalizar("Valor atualizado.");
}

export async function alternarStatusNecessidade(necessidade: Pick<Necessidade, "id" | "status">) {
  const { entidade, repo, finalizar } = await contexto();
  const status = necessidade.status === "aberta" ? "concluida" : "aberta";
  const { error } = await repo.atualizar(entidade.id, necessidade.id, { status });
  return error ? falha(mensagemErroBanco(error)) : finalizar("Status atualizado.");
}

export async function excluirNecessidade(id: string) {
  const { entidade, repo, finalizar } = await contexto();
  const { error } = await repo.excluir(entidade.id, id);
  return error ? falha(mensagemErroBanco(error)) : finalizar("Necessidade excluída.");
}
