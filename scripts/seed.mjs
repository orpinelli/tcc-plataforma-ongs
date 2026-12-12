// Popula o banco com os clubes de serviço cadastrados (dados públicos, ver scripts/dados/clubes.mjs).
// Funciona no Supabase local e na nuvem. Uso: npm run seed
// Requer no arquivo .env da raiz: SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.
// Senhas: SENHA_CONTAS no .env (útil no Supabase local); sem ela, cada conta recebe uma senha aleatória,
// que não é exibida. Para definir a senha de uma conta depois: node scripts/definir-senha.mjs <e-mail>
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { lerEnvRaiz } from "./util.mjs";
import { CLUBES } from "./dados/clubes.mjs";

const env = { ...lerEnvRaiz(), ...process.env };
const url = env.SUPABASE_URL;
const chaveServico = env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !chaveServico) {
  console.error("Faltam SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no arquivo .env da raiz.");
  console.error("Supabase local: rode 'npm run env:local'. Nuvem: copie .env.example para .env e preencha.");
  process.exit(1);
}

const supabase = createClient(url, chaveServico, { auth: { persistSession: false } });

/** Domínio reservado para testes (RFC 2606): as contas de acesso não são e-mails reais. */
const DOMINIO = "@conectasocial.test";
/** Contas criadas por versões anteriores do seed, removidas na limpeza. */
const DOMINIOS_ANTIGOS = ["@exemplo.org"];

const senha = () => env.SENHA_CONTAS || crypto.randomBytes(18).toString("base64url");

const usuarios = [
  { email: "admin" + DOMINIO, nome: "Administração da Plataforma", admin: true },
  ...CLUBES.map((c) => ({ email: c.conta + DOMINIO, nome: "Responsável – " + c.nome })),
];

async function removerContasDoSeed() {
  const { data, error } = await supabase.auth.admin.listUsers({ perPage: 1000 });
  if (error) throw error;
  const dominios = [DOMINIO, ...DOMINIOS_ANTIGOS];
  for (const u of data.users.filter((u) => dominios.some((d) => u.email?.endsWith(d)))) {
    const { error: e } = await supabase.auth.admin.deleteUser(u.id);
    if (e) throw e;
  }
}

async function main() {
  console.log("1/3 Removendo as contas criadas pelo seed (e as entidades delas)...");
  await removerContasDoSeed();

  console.log("2/3 Criando as contas de acesso...");
  const ids = {};
  for (const u of usuarios) {
    const { data, error } = await supabase.auth.admin.createUser({
      email: u.email,
      password: senha(),
      email_confirm: true,
      user_metadata: { nome: u.nome },
    });
    if (error) throw error;
    ids[u.email] = data.user.id;
    if (u.admin) {
      const { error: e } = await supabase.from("perfis").update({ papel: "admin" }).eq("id", data.user.id);
      if (e) throw e;
    }
  }

  console.log("3/3 Criando os clubes e as novidades públicas...");
  // eslint-disable-next-line no-unused-vars
  for (const { conta, sigla, necessidades, prestacoes, campanhas, novidades, ...dados } of CLUBES) {
    const { data: ent, error } = await supabase
      .from("entidades")
      .insert({ ...dados, logo_url: `/logos/${dados.slug}.png`, dono_id: ids[conta + DOMINIO] })
      .select("id")
      .single();
    if (error) throw error;
    const filhos = [
      ["necessidades", necessidades],
      ["prestacoes_contas", prestacoes],
      ["campanhas", campanhas],
      ["novidades", novidades],
    ];
    for (const [tabela, linhas] of filhos) {
      if (!linhas.length) continue;
      const { error: e } = await supabase.from(tabela).insert(linhas.map((l) => ({ ...l, entidade_id: ent.id })));
      if (e) throw e;
    }
  }

  console.log("\nPronto! Contas de acesso:");
  console.table(usuarios.map((u) => ({ email: u.email, papel: u.admin ? "admin" : "clube" })));
  console.log(env.SENHA_CONTAS ? "Senha: a definida em SENHA_CONTAS." : "Senhas aleatórias (não exibidas). Use: node scripts/definir-senha.mjs <e-mail>");
}

main().catch((erro) => {
  console.error("Erro ao popular o banco:", erro.message ?? erro);
  process.exit(1);
});
