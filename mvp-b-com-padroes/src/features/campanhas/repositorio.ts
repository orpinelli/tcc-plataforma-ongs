import type { SupabaseClient } from "@supabase/supabase-js";
import type { Campanha } from "./modelo";
import type { DadosCampanha } from "./schemas";

type Linha = { id: string; entidade_id: string; titulo: string; descricao: string; meta: number; arrecadado: number; termina_em: string };

const paraCampanha = (l: Linha): Campanha => ({
  id: l.id,
  entidadeId: l.entidade_id,
  titulo: l.titulo,
  descricao: l.descricao,
  meta: Number(l.meta),
  arrecadado: Number(l.arrecadado),
  terminaEm: l.termina_em,
});

/** Repository das campanhas. */
export function repositorioCampanhas(db: SupabaseClient) {
  return {
    async listarDaEntidade(entidadeId: string): Promise<Campanha[]> {
      const { data, error } = await db.from("campanhas").select("*").eq("entidade_id", entidadeId).order("termina_em", { ascending: false });
      if (error) throw error;
      return (data as Linha[]).map(paraCampanha);
    },

    criar: (entidadeId: string, d: DadosCampanha) =>
      db.from("campanhas").insert({ entidade_id: entidadeId, titulo: d.titulo, descricao: d.descricao, meta: d.meta, termina_em: d.terminaEm }),

    excluir: (entidadeId: string, id: string) => db.from("campanhas").delete().eq("id", id).eq("entidade_id", entidadeId),
  };
}
