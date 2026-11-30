import { z } from "zod";

/** Valida o evento antes de gravar (a action é pública). */
export const eventoDoacaoSchema = z.object({
  necessidadeId: z.uuid(),
  etapa: z.enum(["inicio", "metodo", "concluida"]),
  metodo: z.enum(["", "pix", "cartao"]),
  valor: z.number().min(0).max(100000),
});
