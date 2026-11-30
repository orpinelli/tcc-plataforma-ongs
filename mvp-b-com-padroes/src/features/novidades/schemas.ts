import { z } from "zod";

export const novidadeSchema = z.object({
  titulo: z.string().trim().min(3, "O título deve ter pelo menos 3 caracteres.").max(120),
  texto: z.string().trim().min(3, "O texto deve ter pelo menos 3 caracteres.").max(2000),
});

export type DadosNovidade = z.infer<typeof novidadeSchema>;
