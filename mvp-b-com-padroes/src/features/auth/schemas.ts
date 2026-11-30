import { z } from "zod";

const email = z.email("Informe um e-mail válido.");
const senha = z.string().min(6, "A senha deve ter pelo menos 6 caracteres.");

export const loginSchema = z.object({ email, senha });

export const cadastroSchema = z.object({
  nome: z.string().trim().min(3, "Informe seu nome completo."),
  email,
  senha,
});
