import type { SupabaseClient } from "@supabase/supabase-js";
import type { Prestacao } from "./modelo";
import type { DadosPrestacao } from "./schemas";

/** Repository da prestação de contas. */
export function repositorioPrestacoes(db: SupabaseClient) {
  return {
    async listarDaEntidade(entidadeId: string): Promise<Prestacao[]> {
      const { data, error } = await db.from("prestacoes_contas").select("*").eq("entidade_id", entidadeId).order("data", { ascending: false });
      if (error) throw error;
      return data.map((l) => ({ id: l.id, data: l.data, descricao: l.descricao, categoria: l.categoria, valor: Number(l.valor) }));
    },

    criar: (entidadeId: string, dados: DadosPrestacao) => db.from("prestacoes_contas").insert({ ...dados, entidade_id: entidadeId }),

    excluir: (entidadeId: string, id: string) => db.from("prestacoes_contas").delete().eq("id", id).eq("entidade_id", entidadeId),
  };
}
