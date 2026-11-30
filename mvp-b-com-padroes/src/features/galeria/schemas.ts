import { z } from "zod";
import { TAMANHO_MAXIMO, TIPOS_IMAGEM, type TipoImagem } from "./modelo";

export const fotoSchema = z.object({
  arquivo: z
    .instanceof(File, { message: "Escolha uma imagem." })
    .refine((f) => f.size > 0, "Escolha uma imagem.")
    .refine((f) => f.type in TIPOS_IMAGEM, "Use uma imagem JPG, PNG ou WebP.")
    .refine((f) => f.size <= TAMANHO_MAXIMO, "A imagem deve ter no máximo 3 MB."),
  legenda: z.string().trim().max(200, "A legenda deve ter no máximo 200 caracteres.").default(""),
});

export type DadosFoto = z.infer<typeof fotoSchema>;
export const extensaoDe = (arquivo: File) => TIPOS_IMAGEM[arquivo.type as TipoImagem];
