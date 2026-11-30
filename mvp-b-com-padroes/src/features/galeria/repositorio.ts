import type { SupabaseClient } from "@supabase/supabase-js";
import { BALDE, type Foto } from "./modelo";
import { extensaoDe, type DadosFoto } from "./schemas";

/** Repository da galeria: coordena o arquivo (Storage) e o registro (tabela fotos). */
export function repositorioGaleria(db: SupabaseClient) {
  const balde = db.storage.from(BALDE);
  const urlPublica = (caminho: string) => balde.getPublicUrl(caminho).data.publicUrl;

  return {
    async listarDaEntidade(entidadeId: string): Promise<Foto[]> {
      const { data, error } = await db.from("fotos").select("*").eq("entidade_id", entidadeId).order("criado_em", { ascending: false });
      if (error) throw error;
      return data.map((f) => ({ id: f.id, caminho: f.caminho, legenda: f.legenda, url: urlPublica(f.caminho) }));
    },

    async enviar(entidadeId: string, { arquivo, legenda }: DadosFoto) {
      const caminho = `${entidadeId}/${crypto.randomUUID()}.${extensaoDe(arquivo)}`;
      const envio = await balde.upload(caminho, arquivo, { contentType: arquivo.type });
      if (envio.error) return { error: { message: envio.error.message } };
      const { error } = await db.from("fotos").insert({ entidade_id: entidadeId, caminho, legenda });
      if (error) await balde.remove([caminho]);
      return { error };
    },

    async excluir(entidadeId: string, id: string) {
      const { data, error } = await db.from("fotos").delete().eq("id", id).eq("entidade_id", entidadeId).select("caminho").maybeSingle();
      if (!error && data) await balde.remove([data.caminho]);
      return { error };
    },
  };
}
