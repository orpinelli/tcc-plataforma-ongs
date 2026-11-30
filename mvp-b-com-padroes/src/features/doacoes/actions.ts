"use server";

import { createClient } from "@/lib/supabase/server";
import type { EventoDoacao } from "./modelo";
import { repositorioDoacoes } from "./repositorio";
import { eventoDoacaoSchema } from "./schemas";

export async function registrarEtapaDoacao(evento: EventoDoacao) {
  const resultado = eventoDoacaoSchema.safeParse(evento);
  if (!resultado.success) return;
  await repositorioDoacoes(await createClient()).registrar(resultado.data);
}
