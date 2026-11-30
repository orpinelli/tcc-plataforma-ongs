"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { falha, validar, type ResultadoAcao } from "@/lib/resultado";
import { cadastroSchema, loginSchema } from "./schemas";

export async function entrar(_: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { dados, erro } = validar(loginSchema, formData);
  if (erro) return erro;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email: dados.email, password: dados.senha });
  if (error) return falha("E-mail ou senha incorretos.");
  redirect("/painel");
}

export async function cadastrar(_: ResultadoAcao, formData: FormData): Promise<ResultadoAcao> {
  const { dados, erro } = validar(cadastroSchema, formData);
  if (erro) return erro;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: dados.email,
    password: dados.senha,
    options: { data: { nome: dados.nome } },
  });
  if (error) return falha("Não foi possível criar a conta: " + error.message);
  if (!data.session) return falha("Conta criada. Confirme seu e-mail antes de entrar.");
  redirect("/painel");
}
