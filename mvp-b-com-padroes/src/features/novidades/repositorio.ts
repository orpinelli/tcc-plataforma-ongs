import type { SupabaseClient } from "@supabase/supabase-js";
import { QTD_MURAL, type Novidade } from "./modelo";
import type { DadosNovidade } from "./schemas";

type Linha = { id: string; titulo: string; texto: string; criado_em: string; entidades?: { nome: string; slug: string } | null };

const paraNovidade = (l: Linha): Novidade => ({
  id: l.id,
  titulo: l.titulo,
  texto: l.texto,
  criadoEm: l.criado_em,
  entidade: l.entidades ?? undefined,
});

/** Repository das novidades (mural geral e publicações de cada ONG). */
export function repositorioNovidades(db: SupabaseClient) {
  return {
    async listarDaEntidade(entidadeId: string): Promise<Novidade[]> {
      const { data, error } = await db.from("novidades").select("*").eq("entidade_id", entidadeId).order("criado_em", { ascending: false });
      if (error) throw error;
      return (data as Linha[]).map(paraNovidade);
    },

    async listarRecentes(): Promise<Novidade[]> {
      const { data, error } = await db
        .from("novidades")
        .select("id, titulo, texto, criado_em, entidades(nome, slug)")
        .order("criado_em", { ascending: false })
        .limit(QTD_MURAL);
      if (error) throw error;
      return (data as unknown as Linha[]).map(paraNovidade);
    },

    criar: (entidadeId: string, d: DadosNovidade) => db.from("novidades").insert({ entidade_id: entidadeId, ...d }),

    excluir: (entidadeId: string, id: string) => db.from("novidades").delete().eq("id", id).eq("entidade_id", entidadeId),
  };
}
