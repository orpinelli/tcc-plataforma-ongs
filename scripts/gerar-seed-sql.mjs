// Gera supabase/seed-nuvem.sql com os clubes de serviço (mesmo conteúdo de scripts/seed.mjs),
// para rodar no SQL Editor do Supabase da nuvem.
// Uso: node scripts/gerar-seed-sql.mjs
// As contas recebem senhas aleatórias; para definir uma: node scripts/definir-senha.mjs <e-mail>
import fs from "node:fs";
import path from "node:path";
import { RAIZ } from "./util.mjs";
import { CLUBES } from "./dados/clubes.mjs";

const DOMINIO = "@conectasocial.test";
const q = (v) => (v === null || v === undefined ? "null" : typeof v === "number" ? String(v) : `'${String(v).replaceAll("'", "''")}'`);
const lista = (vs) => vs.map(q).join(", ");
const TIPOS = { meta: "numeric", arrecadado: "numeric", valor: "numeric", data: "date", termina_em: "date", criado_em: "timestamptz", latitude: "float8", longitude: "float8", ano_fundacao: "int" };

const contas = [["admin" + DOMINIO, "Administração da Plataforma"], ...CLUBES.map((c) => [c.conta + DOMINIO, "Responsável – " + c.nome])];

const linhas = [
  "-- Clubes de serviço da plataforma Conecta Social (gerado por scripts/gerar-seed-sql.mjs a partir de scripts/dados/clubes.mjs).",
  "-- Dados públicos e verificados; fontes em docs/11-clubes-de-servico.md.",
  "-- Pode ser rodado mais de uma vez: apaga as contas do seed (e, em cascata, as entidades delas) e recria tudo.",
  "-- Senhas aleatórias e desconhecidas: defina com node scripts/definir-senha.mjs <e-mail>.",
  `delete from auth.users where email like '%${DOMINIO}' or email like '%@exemplo.org';`,
  "",
  "with dados(email, nome) as (values",
  contas.map(([e, n]) => `  (${q(e)}, ${q(n)})`).join(",\n"),
  "), u as (",
  "  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)",
  "  select '00000000-0000-0000-0000-000000000000', gen_random_uuid(), 'authenticated', 'authenticated', d.email,",
  "         extensions.crypt(encode(extensions.gen_random_bytes(18), 'base64'), extensions.gen_salt('bf')), now(),",
  `         '{"provider":"email","providers":["email"]}', jsonb_build_object('nome', d.nome), now(), now(), '', '', '', ''`,
  "  from dados d",
  "  returning id, email",
  ")",
  "insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)",
  "select gen_random_uuid(), u.id, u.id::text, jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true), 'email', now(), now(), now() from u;",
  "",
  `update public.perfis set papel = 'admin' where id = (select id from auth.users where email = 'admin${DOMINIO}');`,
  "",
];

const campos = ["slug", "nome", "causa", "descricao", "historia", "cidade", "uf", "endereco", "latitude", "longitude", "ano_fundacao", "email_contato", "telefone", "site", "logo_url", "status"];
const valor = (c, campo) => (campo === "logo_url" ? `/logos/${c.slug}.png` : c[campo]);
linhas.push(
  `insert into public.entidades (dono_id, ${campos.join(", ")})`,
  `select u.id, ${campos.map((c) => `v.${c}::${TIPOS[c] ?? "text"}`).join(", ")}`,
  `from (values\n${CLUBES.map((c) => `  (${lista([c.conta + DOMINIO, ...campos.map((campo) => valor(c, campo))])})`).join(",\n")}\n) as v(email, ${campos.join(", ")})`,
  "join auth.users u on u.email = v.email;",
  "",
);

/** Um INSERT por tabela: VALUES com o slug do clube, ligado à entidade por JOIN. */
function inserir(tabela, colunas, registros) {
  if (!registros.length) return;
  linhas.push(
    `insert into public.${tabela} (entidade_id, ${colunas.join(", ")})`,
    `select e.id, ${colunas.map((c) => `v.${c}::${TIPOS[c] ?? "text"}`).join(", ")}`,
    `from (values\n${registros.map((r) => `  (${lista(r)})`).join(",\n")}\n) as v(slug, ${colunas.join(", ")})`,
    "join public.entidades e on e.slug = v.slug;",
    "",
  );
}
const todas = (chave, f) => CLUBES.flatMap((c) => c[chave].map((x) => [c.slug, ...f(x)]));
inserir("necessidades", ["tipo", "titulo", "descricao", "meta", "arrecadado", "unidade"], todas("necessidades", (n) => [n.tipo, n.titulo, n.descricao ?? "", n.meta, n.arrecadado, n.unidade ?? ""]));
inserir("prestacoes_contas", ["data", "descricao", "categoria", "valor"], todas("prestacoes", (p) => [p.data, p.descricao, p.categoria, p.valor]));
inserir("campanhas", ["titulo", "descricao", "meta", "arrecadado", "termina_em"], todas("campanhas", (c) => [c.titulo, c.descricao, c.meta, c.arrecadado, c.termina_em]));
inserir("novidades", ["titulo", "texto", "criado_em"], todas("novidades", (n) => [n.titulo, n.texto, n.criado_em]));

const destino = path.join(RAIZ, "supabase", "seed-nuvem.sql");
fs.writeFileSync(destino, linhas.join("\n") + "\n");
console.log("Gerado:", path.relative(RAIZ, destino));
