import { z } from "zod";
import { CATEGORIAS } from "./modelo";

export const prestacaoSchema = z.object({
  data: z.iso.date("Informe a data."),
  descricao: z.string().trim().min(3, "A descrição deve ter pelo menos 3 caracteres."),
  categoria: z.enum(CATEGORIAS, "Categoria inválida."),
  valor: z.preprocess((v) => Number(String(v).replace(",", ".")), z.number("O valor deve ser maior que zero.").positive("O valor deve ser maior que zero.")),
});

export type DadosPrestacao = z.infer<typeof prestacaoSchema>;
