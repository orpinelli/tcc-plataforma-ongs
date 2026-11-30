import type { SupabaseClient } from "@supabase/supabase-js";
import type { EventoDoacao } from "./modelo";

const MVP = "B";

/** Repository: grava as etapas do funil de doação simulada. */
export function repositorioDoacoes(db: SupabaseClient) {
  return {
    async registrar(e: EventoDoacao) {
      await db.from("doacoes_simuladas").insert({ mvp: MVP, necessidade_id: e.necessidadeId, etapa: e.etapa, metodo: e.metodo, valor: e.valor });
    },
  };
}
