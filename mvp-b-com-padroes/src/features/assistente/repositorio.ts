import type { SupabaseClient } from "@supabase/supabase-js";
import type { Documento, Trecho } from "./modelo";

/** Repository do assistente: busca semântica e gravação dos trechos/perguntas. */
export function repositorioAssistente(db: SupabaseClient) {
  return {
    async buscarTrechos(vetor: number[], limite = 6): Promise<Trecho[]> {
      const { data, error } = await db.rpc("buscar_documentos", { consulta: JSON.stringify(vetor), limite });
      if (error) throw error;
      return (data ?? []).map((t: Record<string, string | number>) => ({
        conteudo: String(t.conteudo),
        entidadeNome: String(t.entidade_nome),
        entidadeSlug: String(t.entidade_slug),
        similaridade: Number(t.similaridade),
      }));
    },

    async substituirDocumentos(entidadeId: string, documentos: Documento[], vetores: number[][]) {
      await db.from("documentos_rag").delete().eq("entidade_id", entidadeId);
      const linhas = documentos.map((d, i) => ({ ...d, entidade_id: entidadeId, embedding: JSON.stringify(vetores[i]) }));
      const { error } = await db.from("documentos_rag").insert(linhas);
      if (error) throw error;
    },

    registrarPergunta: (dados: { pergunta: string; qtdFontes: number; duracaoMs: number; sucesso: boolean }) =>
      db.from("perguntas_assistente").insert({
        mvp: "B",
        pergunta: dados.pergunta,
        qtd_fontes: dados.qtdFontes,
        duracao_ms: dados.duracaoMs,
        sucesso: dados.sucesso,
      }),
  };
}
