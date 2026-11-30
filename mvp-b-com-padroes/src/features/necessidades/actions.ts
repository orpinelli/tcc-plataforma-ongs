"use server";

import { revalidatePath } from "next/cache";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { falha, mensagemErroBanco, sucesso, validar, type ResultadoAcao } from "@/lib/resultado";
import type { Necessidade } from "./modelo";
import { repositorioNecessidades } from "./repositorio";
import { arrecadadoSchema, necessidadeSchema } from "./schemas";

/** Toda ação: 1) confere o dono, 2) valida, 3) grava pelo repository, 4) atualiza as telas. */
async function contexto() {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  return { entidade, repo: repositorioNecessidades(db) };
}

function concluir(entidadeSlug: string, mensagem: string) {
  revalidatePath("/painel", "layout");
  revalidatePath(`/${entidadeSlug}`);
  return sucesso(mensagem);
}

export async function criarNecessidade(_: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { entidade, repo } = await contexto();
  const { dados, erro } = validar(necessidadeSchema, formData);
  if (erro) return erro;
  const { error } = await repo.criar(entidade.id, dados);
  return error ? falha(mensagemErroBanco(error)) : concluir(entidade.slug, "Necessidade adicionada.");
}

export async function atualizarArrecadado(necessidade: Pick<Necessidade, "id" | "meta">, _: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { entidade, repo } = await contexto();
  const { dados, erro } = validar(arrecadadoSchema, formData);
  if (erro) return erro;
  const status = dados.arrecadado >= necessidade.meta ? "concluida" : "aberta";
  const { error } = await repo.atualizar(entidade.id, necessidade.id, { arrecadado: dados.arrecadado, status });
  return error ? falha(mensagemErroBanco(error)) : concluir(entidade.slug, "Valor atualizado.");
}

export async function alternarStatusNecessidade(necessidade: Pick<Necessidade, "id" | "status">) {
  const { entidade, repo } = await contexto();
  const status = necessidade.status === "aberta" ? "concluida" : "aberta";
  const { error } = await repo.atualizar(entidade.id, necessidade.id, { status });
  return error ? falha(mensagemErroBanco(error)) : concluir(entidade.slug, "Status atualizado.");
}

export async function excluirNecessidade(id: string) {
  const { entidade, repo } = await contexto();
  const { error } = await repo.excluir(entidade.id, id);
  return error ? falha(mensagemErroBanco(error)) : concluir(entidade.slug, "Necessidade excluída.");
}
