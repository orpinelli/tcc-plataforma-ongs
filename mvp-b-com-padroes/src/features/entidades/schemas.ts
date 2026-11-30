import { z } from "zod";

export const SLUGS_RESERVADOS = ["entrar", "cadastrar", "painel", "admin", "sair", "api"];

const textoOpcional = z.string().trim().default("");

export const entidadeSchema = z.object({
  nome: z.string().trim().min(3, "O nome deve ter pelo menos 3 caracteres."),
  slug: z
    .string()
    .trim()
    .min(3, "O endereço deve ter pelo menos 3 caracteres.")
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use letras minúsculas, números e hífens.")
    .refine((s) => !SLUGS_RESERVADOS.includes(s), "Este endereço é reservado."),
  causa: z.string().trim().min(1, "Informe a causa da entidade."),
  descricao: textoOpcional,
  historia: textoOpcional,
  cidade: textoOpcional,
  uf: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^([A-Z]{2})?$/, "A UF deve ter 2 letras.")
    .default(""),
  emailContato: z.union([z.literal(""), z.email("E-mail de contato inválido.")]).default(""),
  telefone: textoOpcional,
});

export type DadosEntidade = z.infer<typeof entidadeSchema>;
