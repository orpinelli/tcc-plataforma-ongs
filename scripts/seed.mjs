// Popula o banco com dados de exemplo (funciona no Supabase local e na nuvem).
// Uso: npm run seed
// Requer no arquivo .env da raiz: SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.
import { createClient } from "@supabase/supabase-js";
import { lerEnvRaiz } from "./util.mjs";
import { ONGS_EXTRAS } from "./dados/ongs-extras.mjs";

const env = lerEnvRaiz();
const url = env.SUPABASE_URL;
const chaveServico = env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !chaveServico) {
  console.error("Faltam SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no arquivo .env da raiz.");
  console.error("Supabase local: rode 'npm run env:local'. Nuvem: copie .env.example para .env e preencha.");
  process.exit(1);
}

const supabase = createClient(url, chaveServico, { auth: { persistSession: false } });

const SENHA_PADRAO = "Tcc@2026";
const DOMINIO = "@exemplo.org";

const usuarios = [
  { email: "admin" + DOMINIO, nome: "Administração da Plataforma", admin: true },
  { email: "lar.esperanca" + DOMINIO, nome: "Marta Oliveira" },
  { email: "semear" + DOMINIO, nome: "Carlos Mendes" },
  { email: "patas.unidas" + DOMINIO, nome: "Juliana Prado" },
  { email: "cozinha.vilanova" + DOMINIO, nome: "Roberto Lima" },
  ...ONGS_EXTRAS.map((o) => ({ email: o.email, nome: o.dono })),
];

/** Data relativa a hoje (AAAA-MM-DD), para as campanhas não vencerem. */
const emDias = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

const entidades = [
  {
    email: "lar.esperanca" + DOMINIO,
    slug: "lar-esperanca",
    logo_url: "/logos/lar-esperanca.png",
    nome: "Lar Esperança",
    causa: "Idosos",
    descricao: "Casa de acolhimento para idosos em situação de vulnerabilidade.",
    historia:
      "Fundado em 1998 por um grupo de voluntários, o Lar Esperança acolhe hoje 42 idosos, oferecendo moradia, alimentação, cuidados de saúde e atividades de convivência.",
    cidade: "Piracicaba",
    uf: "SP",
    email_contato: "contato@laresperanca.org.br",
    telefone: "(19) 3422-1000",
    endereco: "Rua Governador Pedro de Toledo, 1200 - Centro",
    latitude: -22.7253,
    longitude: -47.6492,
    ano_fundacao: 1998,
    status: "aprovada",
    necessidades: [
      { tipo: "dinheiro", titulo: "Reforma da cozinha", descricao: "Troca do fogão industrial e da instalação de gás.", meta: 15000, arrecadado: 9200 },
      { tipo: "item", titulo: "Fraldas geriátricas", descricao: "Tamanhos G e EG.", meta: 300, arrecadado: 120, unidade: "pacotes" },
      { tipo: "item", titulo: "Leite integral", meta: 200, arrecadado: 200, unidade: "litros", status: "concluida" },
    ],
    prestacoes: [
      { data: "2026-09-15", descricao: "Compra de medicamentos de uso contínuo", categoria: "Saúde", valor: 2350.4 },
      { data: "2026-10-02", descricao: "Conta de energia elétrica", categoria: "Manutenção", valor: 980.0 },
      { data: "2026-10-20", descricao: "Compra de alimentos (hortifrúti)", categoria: "Alimentação", valor: 1640.75 },
    ],
    campanhas: [
      { titulo: "Natal sem solidão", descricao: "Ceia e presentes para os 42 moradores.", meta: 6000, arrecadado: 2150, termina_em: emDias(24) },
      { titulo: "Inverno aquecido", descricao: "Cobertores e aquecedores para os quartos.", meta: 3000, arrecadado: 3000, termina_em: emDias(-30) },
    ],
    novidades: [
      { titulo: "Meta do leite atingida", texto: "Recebemos os 200 litros de leite. Obrigado a todos que ajudaram!", criado_em: emDias(-3) + "T12:00:00Z" },
      { titulo: "Começou a reforma da cozinha", texto: "O fogão industrial já foi trocado. Agora falta a instalação de gás.", criado_em: emDias(-10) + "T12:00:00Z" },
    ],
  },
  {
    email: "semear" + DOMINIO,
    slug: "instituto-semear",
    logo_url: "/logos/instituto-semear.png",
    nome: "Instituto Semear",
    causa: "Educação",
    descricao: "Reforço escolar e atividades culturais para crianças de 6 a 14 anos.",
    historia:
      "O Instituto Semear nasceu em 2012 na periferia de Campinas. Atende 180 crianças no contraturno escolar com reforço de português e matemática, música e esportes.",
    cidade: "Campinas",
    uf: "SP",
    email_contato: "ola@institutosemear.org.br",
    telefone: "(19) 3255-2000",
    endereco: "Av. Francisco Glicério, 900 - Centro",
    latitude: -22.9056,
    longitude: -47.0608,
    ano_fundacao: 2010,
    status: "aprovada",
    necessidades: [
      { tipo: "item", titulo: "Kits de material escolar", descricao: "Caderno, lápis, borracha e mochila.", meta: 150, arrecadado: 60, unidade: "kits" },
      { tipo: "dinheiro", titulo: "Bolsas para educadores", descricao: "Ajuda de custo para 3 educadores no semestre.", meta: 6000, arrecadado: 1500 },
    ],
    prestacoes: [
      { data: "2026-08-10", descricao: "Compra de livros paradidáticos", categoria: "Educação", valor: 1200.0 },
      { data: "2026-09-25", descricao: "Lanches das atividades de sábado", categoria: "Alimentação", valor: 860.3 },
    ],
    novidades: [{ titulo: "Novo turno de reforço", texto: "Abrimos uma turma no período da tarde para mais 20 crianças.", criado_em: emDias(-5) + "T12:00:00Z" }],
  },
  {
    email: "patas.unidas" + DOMINIO,
    slug: "patas-unidas",
    logo_url: "/logos/patas-unidas.png",
    nome: "Patas Unidas",
    causa: "Proteção animal",
    descricao: "Resgate, tratamento e adoção responsável de cães e gatos.",
    historia:
      "Desde 2016, a Patas Unidas já encaminhou mais de 1.300 animais para adoção. Mantém um abrigo com 90 animais e realiza mutirões de castração.",
    cidade: "Ribeirão Preto",
    uf: "SP",
    email_contato: "adote@patasunidas.org.br",
    telefone: "(16) 3610-3000",
    endereco: "Rua Álvares Cabral, 450 - Centro",
    latitude: -21.1775,
    longitude: -47.8103,
    ano_fundacao: 2015,
    status: "aprovada",
    necessidades: [
      { tipo: "item", titulo: "Ração para cães adultos", meta: 500, arrecadado: 310, unidade: "kg" },
      { tipo: "dinheiro", titulo: "Mutirão de castração", descricao: "Castração de 80 animais em parceria com clínica.", meta: 8000, arrecadado: 7800 },
    ],
    prestacoes: [
      { data: "2026-10-05", descricao: "Vacinas V10 e antirrábica", categoria: "Saúde", valor: 1875.0 },
      { data: "2026-11-01", descricao: "Aluguel do abrigo", categoria: "Manutenção", valor: 2200.0 },
    ],
  },
  {
    email: "cozinha.vilanova" + DOMINIO,
    slug: "cozinha-solidaria-vila-nova",
    logo_url: "/logos/cozinha-solidaria-vila-nova.png",
    nome: "Cozinha Solidária Vila Nova",
    causa: "Combate à fome",
    descricao: "Preparo e distribuição de refeições para famílias da comunidade.",
    historia: "Iniciativa comunitária criada em 2021, que distribui cerca de 300 marmitas por semana.",
    cidade: "São Paulo",
    uf: "SP",
    email_contato: "cozinhavilanova@exemplo.org",
    telefone: "(11) 4000-4000",
    endereco: "Rua Vergueiro, 3000 - Vila Mariana",
    latitude: -23.588,
    longitude: -46.634,
    ano_fundacao: 2021,
    status: "pendente",
    necessidades: [],
    prestacoes: [],
  },
  ...ONGS_EXTRAS.map(({ dono, ...ong }) => ong), // eslint-disable-line no-unused-vars
];

async function removerUsuariosDeExemplo() {
  const { data, error } = await supabase.auth.admin.listUsers({ perPage: 1000 });
  if (error) throw error;
  for (const u of data.users.filter((u) => u.email?.endsWith(DOMINIO))) {
    const { error: e } = await supabase.auth.admin.deleteUser(u.id);
    if (e) throw e;
  }
}

async function main() {
  console.log("1/3 Removendo dados de exemplo anteriores...");
  await removerUsuariosDeExemplo();

  console.log("2/3 Criando usuários...");
  const ids = {};
  for (const u of usuarios) {
    const { data, error } = await supabase.auth.admin.createUser({
      email: u.email,
      password: SENHA_PADRAO,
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

  console.log("3/3 Criando entidades, necessidades e prestações de contas...");
  for (const { email, necessidades, prestacoes, campanhas = [], novidades = [], ...dados } of entidades) {
    const { data: ent, error } = await supabase
      .from("entidades")
      .insert({ ...dados, dono_id: ids[email] })
      .select("id")
      .single();
    if (error) throw error;
    if (necessidades.length) {
      const { error: e } = await supabase.from("necessidades").insert(necessidades.map((n) => ({ ...n, entidade_id: ent.id })));
      if (e) throw e;
    }
    if (prestacoes.length) {
      const { error: e } = await supabase.from("prestacoes_contas").insert(prestacoes.map((p) => ({ ...p, entidade_id: ent.id })));
      if (e) throw e;
    }
    if (campanhas.length) {
      const { error: e } = await supabase.from("campanhas").insert(campanhas.map((c) => ({ ...c, entidade_id: ent.id })));
      if (e) throw e;
    }
    if (novidades.length) {
      const { error: e } = await supabase.from("novidades").insert(novidades.map((n) => ({ ...n, entidade_id: ent.id })));
      if (e) throw e;
    }
  }

  console.log("\nPronto! Contas de teste (senha: " + SENHA_PADRAO + "):");
  console.table(usuarios.map((u) => ({ email: u.email, papel: u.admin ? "admin" : "entidade" })));
}

main().catch((erro) => {
  console.error("Erro ao popular o banco:", erro.message ?? erro);
  process.exit(1);
});
