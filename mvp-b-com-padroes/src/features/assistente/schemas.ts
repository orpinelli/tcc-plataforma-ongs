import { z } from "zod";

export const perguntaSchema = z.object({
  pergunta: z.string().trim().min(3, "Escreva uma pergunta.").max(300, "A pergunta deve ter no máximo 300 caracteres."),
});
