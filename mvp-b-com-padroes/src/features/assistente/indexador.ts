import type { SupabaseClient } from "@supabase/supabase-js";
import { repositorioEntidades } from "@/features/entidades/repositorio";
import { repositorioNecessidades } from "@/features/necessidades/repositorio";
import { repositorioPrestacoes } from "@/features/prestacao-contas/repositorio";
import { gerarEmbeddings, iaConfigurada } from "@/lib/ia/gemini";
import { montarDocumentos } from "./documentos";
import { repositorioAssistente } from "./repositorio";

/**
 * Recria os trechos do assistente de uma entidade.
 * Chamado pelas ações depois de qualquer alteração; uma falha aqui não desfaz a alteração.
 */
export async function reindexarEntidade(db: SupabaseClient, entidadeId: string) {
  if (!iaConfigurada()) return;
  try {
    const entidade = await repositorioEntidades(db).buscarPorId(entidadeId);
    if (!entidade) return;
    const [necessidades, prestacoes] = await Promise.all([
      repositorioNecessidades(db).listarDaEntidade(entidadeId),
      repositorioPrestacoes(db).listarDaEntidade(entidadeId),
    ]);
    const documentos = montarDocumentos(entidade, necessidades, prestacoes);
    const vetores = await gerarEmbeddings(documentos.map((d) => d.conteudo), "documento");
    await repositorioAssistente(db).substituirDocumentos(entidadeId, documentos, vetores);
  } catch (erro) {
    console.error("Falha ao reindexar o assistente:", erro);
  }
}
