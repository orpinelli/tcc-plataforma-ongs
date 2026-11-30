// Gera supabase/seed-ongs-extras.sql com as 20 ONGs extras (para rodar no SQL Editor da nuvem).
// Uso: node scripts/gerar-seed-extras.mjs
import fs from "node:fs";
import path from "node:path";
import { RAIZ } from "./util.mjs";
import { ONGS_EXTRAS } from "./dados/ongs-extras.mjs";

const q = (v) => (v === null || v === undefined ? "null" : typeof v === "number" ? String(v) : `'${String(v).replaceAll("'", "''")}'`);
const lista = (vs) => vs.map(q).join(", ");

const linhas = [
  "-- 20 ONGs de exemplo extras (gerado por scripts/gerar-seed-extras.mjs). Senha das contas: Tcc@2026",
  "-- Pode ser rodado mais de uma vez: apaga e recria essas contas.",
  `delete from auth.users where email in (${lista(ONGS_EXTRAS.map((o) => o.email))});`,
  "",
  "with dados(email, nome) as (values",
  ONGS_EXTRAS.map((o) => `  (${q(o.email)}, ${q(o.dono)})`).join(",\n"),
  "), u as (",
  "  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)",
  "  select '00000000-0000-0000-0000-000000000000', gen_random_uuid(), 'authenticated', 'authenticated', d.email, extensions.crypt('Tcc@2026', extensions.gen_salt('bf')), now(),",
  `         '{"provider":"email","providers":["email"]}', jsonb_build_object('nome', d.nome), now(), now(), '', '', '', ''`,
  "  from dados d",
  "  returning id, email",
  ")",
  "insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)",
  "select gen_random_uuid(), u.id, u.id::text, jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true), 'email', now(), now(), now() from u;",
  "",
];

/** Um INSERT por tabela: VALUES com o slug da ONG, ligado à entidade por JOIN. */
function inserir(tabela, colunas, registros, comSlug = true) {
  if (!registros.length) return;
  const valores = registros.map((r) => `  (${lista(r)})`).join(",\n");
  if (!comSlug) {
    linhas.push(`insert into public.${tabela} (${colunas.join(", ")}) values\n${valores};`, "");
    return;
  }
  linhas.push(
    `insert into public.${tabela} (entidade_id, ${colunas.join(", ")})`,
    `select e.id, ${colunas.map((c) => `v.${c}::${TIPOS[c] ?? "text"}`).join(", ")}`,
    `from (values\n${valores}\n) as v(slug, ${colunas.join(", ")})`,
    "join public.entidades e on e.slug = v.slug;",
    "",
  );
}
const TIPOS = { meta: "numeric", arrecadado: "numeric", valor: "numeric", data: "date", termina_em: "date", criado_em: "timestamptz", latitude: "float8", longitude: "float8", ano_fundacao: "int" };

const campos = ["slug", "nome", "causa", "descricao", "historia", "cidade", "uf", "endereco", "latitude", "longitude", "ano_fundacao", "email_contato", "logo_url", "status"];
linhas.push(
  `insert into public.entidades (dono_id, ${campos.join(", ")})`,
  `select u.id, ${campos.map((c) => `v.${c}::${TIPOS[c] ?? "text"}`).join(", ")}`,
  `from (values\n${ONGS_EXTRAS.map((o) => `  (${lista([o.email, ...campos.map((c) => o[c])])})`).join(",\n")}\n) as v(email, ${campos.join(", ")})`,
  "join auth.users u on u.email = v.email;",
  "",
);
const todas = (chave, f) => ONGS_EXTRAS.flatMap((o) => o[chave].map((x) => [o.slug, ...f(x)]));
inserir("necessidades", ["tipo", "titulo", "descricao", "meta", "arrecadado", "unidade"], todas("necessidades", (n) => [n.tipo, n.titulo, n.descricao, n.meta, n.arrecadado, n.unidade ?? ""]));
inserir("prestacoes_contas", ["data", "descricao", "categoria", "valor"], todas("prestacoes", (p) => [p.data, p.descricao, p.categoria, p.valor]));
inserir("campanhas", ["titulo", "descricao", "meta", "arrecadado", "termina_em"], todas("campanhas", (c) => [c.titulo, c.descricao, c.meta, c.arrecadado, c.termina_em]));
inserir("novidades", ["titulo", "texto", "criado_em"], todas("novidades", (n) => [n.titulo, n.texto, n.criado_em]));

linhas.push(
  "-- Logos das 4 ONGs originais.",
  ...["lar-esperanca", "instituto-semear", "patas-unidas", "cozinha-solidaria-vila-nova"].map(
    (s) => `update public.entidades set logo_url = '/logos/${s}.png' where slug = '${s}' and logo_url = '';`,
  ),
);

const destino = path.join(RAIZ, "supabase", "seed-ongs-extras.sql");
fs.writeFileSync(destino, linhas.join("\n") + "\n");
console.log("Gerado:", path.relative(RAIZ, destino));
