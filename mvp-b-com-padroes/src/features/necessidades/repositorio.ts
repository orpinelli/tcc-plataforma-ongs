import type { SupabaseClient } from "@supabase/supabase-js";
import type { Necessidade, StatusNecessidade } from "./modelo";
import type { DadosNecessidade } from "./schemas";

type Linha = Record<string, string | number>;

const paraNecessidade = (l: Linha): Necessidade => ({
  id: String(l.id),
  entidadeId: String(l.entidade_id),
  tipo: l.tipo as Necessidade["tipo"],
  titulo: String(l.titulo),
  descricao: String(l.descricao),
  meta: Number(l.meta),
  arrecadado: Number(l.arrecadado),
  unidade: String(l.unidade),
  status: l.status as StatusNecessidade,
});

/** Repository das necessidades: isola todas as consultas a esta tabela. */
export function repositorioNecessidades(db: SupabaseClient) {
  return {
    async listarDaEntidade(entidadeId: string) {
      const { data, error } = await db
        .from("necessidades")
        .select("*")
        .eq("entidade_id", entidadeId)
        .order("status")
        .order("criado_em", { ascending: false });
      if (error) throw error;
      return data.map(paraNecessidade);
    },

    criar: (entidadeId: string, dados: DadosNecessidade) => db.from("necessidades").insert({ ...dados, entidade_id: entidadeId }),

    atualizar: (entidadeId: string, id: string, campos: Partial<Pick<Necessidade, "arrecadado" | "status">>) =>
      db.from("necessidades").update(campos).eq("id", id).eq("entidade_id", entidadeId),

    excluir: (entidadeId: string, id: string) => db.from("necessidades").delete().eq("id", id).eq("entidade_id", entidadeId),
  };
}
