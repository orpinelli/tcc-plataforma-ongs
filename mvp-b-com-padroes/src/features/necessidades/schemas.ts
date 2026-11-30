import { z } from "zod";
import { CHAVES_TIPOS, obterTipo } from "./tipos";

const numeroPositivo = (mensagem: string) =>
  z.preprocess((v) => Number(String(v).replace(",", ".")), z.number(mensagem).positive(mensagem));

export const necessidadeSchema = z
  .object({
    tipo: z.enum(CHAVES_TIPOS, "Tipo inválido."),
    titulo: z.string().trim().min(3, "O título deve ter pelo menos 3 caracteres."),
    descricao: z.string().trim().default(""),
    meta: numeroPositivo("A meta deve ser maior que zero."),
    unidade: z.string().trim().default(""),
  })
  .refine((d) => !obterTipo(d.tipo).exigeUnidade || d.unidade.length > 0, {
    path: ["unidade"],
    message: "Informe a unidade (ex.: kg, pacotes).",
  })
  .transform((d) => ({ ...d, unidade: obterTipo(d.tipo).exigeUnidade ? d.unidade : "" }));

export const arrecadadoSchema = z.object({
  arrecadado: z.preprocess((v) => Number(String(v).replace(",", ".")), z.number("Informe um valor válido.").min(0, "Informe um valor válido.")),
});

export type DadosNecessidade = z.infer<typeof necessidadeSchema>;
