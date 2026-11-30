import { z } from "zod";

/** Formato único de retorno das Server Actions (usado por todos os formulários). */
export type ResultadoAcao = {
  ok: boolean;
  mensagem?: string;
  erros?: Record<string, string[] | undefined>;
};

export const RESULTADO_INICIAL: ResultadoAcao = { ok: false };

export const sucesso = (mensagem: string): ResultadoAcao => ({ ok: true, mensagem });
export const falha = (mensagem: string): ResultadoAcao => ({ ok: false, mensagem });

/** Valida os dados de um formulário com um schema Zod. */
export function validar<T extends z.ZodType>(schema: T, formData: FormData) {
  const resultado = schema.safeParse(Object.fromEntries(formData));
  if (resultado.success) return { dados: resultado.data as z.infer<T> };
  return {
    erro: {
      ok: false,
      mensagem: "Corrija os campos destacados.",
      erros: z.flattenError(resultado.error).fieldErrors as ResultadoAcao["erros"],
    } satisfies ResultadoAcao,
  };
}

/** Converte erros do banco em mensagens amigáveis. */
export function mensagemErroBanco(erro: { code?: string; message: string }) {
  if (erro.code === "23505") return "Este endereço já está em uso. Escolha outro.";
  return "Não foi possível salvar: " + erro.message;
}
