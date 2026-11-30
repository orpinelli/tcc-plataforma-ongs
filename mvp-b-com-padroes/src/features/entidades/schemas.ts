import { z } from "zod";

export const SLUGS_RESERVADOS = ["entrar", "cadastrar", "painel", "admin", "sair", "api", "entidades", "novidades", "seguindo"];

const textoOpcional = z.string().trim().default("");

/** Número opcional vindo do formulário: vazio vira null; aceita vírgula decimal. */
const numeroOpcional = (min: number, max: number, mensagem: string) =>
  z.preprocess(
    (v) => (v === "" || v == null ? null : Number(String(v).replace(",", "."))),
    z.number(mensagem).min(min, mensagem).max(max, mensagem).nullable(),
  );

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
  endereco: textoOpcional,
  latitude: numeroOpcional(-90, 90, "Latitude inválida."),
  longitude: numeroOpcional(-180, 180, "Longitude inválida."),
  anoFundacao: numeroOpcional(1800, new Date().getFullYear(), "Ano de fundação inválido.").refine((a) => a === null || Number.isInteger(a), "Ano de fundação inválido."),
  logo: z
    .instanceof(File)
    .refine((f) => f.size === 0 || ["image/jpeg", "image/png", "image/webp"].includes(f.type), "O logo deve ser uma imagem JPG, PNG ou WebP.")
    .refine((f) => f.size <= 1024 * 1024, "O logo deve ter no máximo 1 MB.")
    .optional(),
  site: z.union([z.literal(""), z.string().trim().regex(/^https?:\/\//, "O site deve começar com http:// ou https://.")]).default(""),
}).refine((d) => (d.latitude === null) === (d.longitude === null), { message: "Informe latitude e longitude juntas.", path: ["longitude"] });

export type DadosEntidade = z.infer<typeof entidadeSchema>;
