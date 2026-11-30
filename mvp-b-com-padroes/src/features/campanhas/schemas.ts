import { z } from "zod";
import { hojeISO } from "./modelo";

export const campanhaSchema = z.object({
  titulo: z.string().trim().min(3, "O título deve ter pelo menos 3 caracteres."),
  descricao: z.string().trim().max(1000).default(""),
  meta: z.preprocess((v) => Number(String(v).replace(",", ".")), z.number("A meta deve ser maior que zero.").positive("A meta deve ser maior que zero.")),
  terminaEm: z.iso.date("Informe a data de término.").refine((d) => d >= hojeISO(), "A data de término não pode estar no passado."),
});

export type DadosCampanha = z.infer<typeof campanhaSchema>;
