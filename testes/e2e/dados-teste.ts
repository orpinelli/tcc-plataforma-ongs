// Dados temporários dos testes de ponta a ponta.
// Os clubes reais não publicam necessidades nem campanhas; para testar o progresso e a doação simulada,
// os testes criam uma entidade de teste antes de rodar e a apagam no fim (o usuário apagado leva junto,
// em cascata, a entidade, as necessidades e as doações simuladas).
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";
// @ts-expect-error módulo JavaScript compartilhado com os scripts
import { lerEnvRaiz } from "../../scripts/util.mjs";

export const CONTA_TESTE = "e2e@conectasocial.test";
export const SLUG_TESTE = "entidade-de-teste-e2e";

function cliente() {
  const env = { ...lerEnvRaiz(), ...process.env } as Record<string, string | undefined>;
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) throw new Error("Faltam SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env da raiz.");
  return createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
}

export async function apagarDadosTeste() {
  const supabase = cliente();
  const { data, error } = await supabase.auth.admin.listUsers({ perPage: 1000 });
  if (error) throw error;
  for (const u of data.users.filter((u) => u.email === CONTA_TESTE)) {
    const { error: e } = await supabase.auth.admin.deleteUser(u.id);
    if (e) throw e;
  }
}

export async function criarDadosTeste() {
  await apagarDadosTeste();
  const supabase = cliente();
  const { data: conta, error } = await supabase.auth.admin.createUser({
    email: CONTA_TESTE,
    password: crypto.randomBytes(18).toString("base64url"),
    email_confirm: true,
    user_metadata: { nome: "Teste automatizado" },
  });
  if (error) throw error;
  const { data: ent, error: e1 } = await supabase
    .from("entidades")
    .insert({
      dono_id: conta.user.id,
      slug: SLUG_TESTE,
      nome: "Entidade de teste (E2E)",
      causa: "Teste automatizado",
      descricao: "Criada e apagada pelos testes de ponta a ponta.",
      status: "aprovada",
    })
    .select("id")
    .single();
  if (e1) throw e1;
  const { error: e2 } = await supabase.from("necessidades").insert([
    { entidade_id: ent.id, tipo: "dinheiro", titulo: "Necessidade de teste em dinheiro", meta: 1000, arrecadado: 200 },
    { entidade_id: ent.id, tipo: "item", titulo: "Item de teste", meta: 300, arrecadado: 120, unidade: "pacotes" },
  ]);
  if (e2) throw e2;
}
