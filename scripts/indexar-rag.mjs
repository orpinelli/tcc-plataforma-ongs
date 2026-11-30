// Gera os embeddings (vetores) de TODAS as entidades aprovadas para o assistente (RAG).
// Uso: npm run rag:indexar   (rode depois do seed; os MVPs reindexam sozinhos a cada alteração)
// Requer no .env da raiz: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY e GEMINI_API_KEY.
import { createClient } from "@supabase/supabase-js";
import { GoogleGenAI } from "@google/genai";
import { lerEnvRaiz } from "./util.mjs";

const env = { ...lerEnvRaiz(), ...process.env };
if (!env.GEMINI_API_KEY) {
  console.log("GEMINI_API_KEY não definida no .env: indexação do assistente ignorada.");
  process.exit(0);
}

const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const ia = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY, httpOptions: env.GEMINI_BASE_URL ? { baseUrl: env.GEMINI_BASE_URL } : undefined });

const moeda = (v) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const numero = (v) => Number(v).toLocaleString("pt-BR");
const local = (e) => (e.uf ? `${e.cidade}-${e.uf}` : e.cidade);
const quantidade = (n, v) => (n.tipo === "dinheiro" ? moeda(v) : n.tipo === "voluntariado" ? `${numero(v)} voluntários` : `${numero(v)} ${n.unidade}`);

function montarDocumentos(e) {
  const docs = [
    {
      origem: "entidade",
      conteudo: `Entidade: ${e.nome}. Causa: ${e.causa}. Local: ${local(e)}. ${e.descricao} História: ${e.historia} Contato: ${e.email_contato} ${e.telefone}. Página: /${e.slug}.`,
    },
  ];
  for (const n of e.necessidades) {
    docs.push({
      origem: "necessidade",
      conteudo: `Necessidade da entidade ${e.nome} (${local(e)}): ${n.titulo}. Tipo: ${n.tipo}. ${n.descricao} Meta: ${quantidade(n, n.meta)}. Arrecadado: ${quantidade(n, n.arrecadado)}. Situação: ${n.status === "aberta" ? "aberta, ainda precisa de ajuda" : "concluída, meta atingida"}.`,
    });
  }
  if (e.prestacoes_contas.length) {
    const total = e.prestacoes_contas.reduce((t, p) => t + Number(p.valor), 0);
    const itens = e.prestacoes_contas.map((p) => `${p.data}: ${p.descricao} (${p.categoria}) ${moeda(p.valor)}`).join("; ");
    docs.push({ origem: "prestacao", conteudo: `Prestação de contas da entidade ${e.nome}: total aplicado ${moeda(total)}. Gastos: ${itens}.` });
  }
  return docs;
}

const normalizar = (v) => {
  const n = Math.hypot(...v) || 1;
  return v.map((x) => x / n);
};

const { data: entidades, error } = await supabase.from("entidades").select("*, necessidades(*), prestacoes_contas(*)").eq("status", "aprovada");
if (error) throw error;

for (const e of entidades) {
  const docs = montarDocumentos(e);
  const resposta = await ia.models.embedContent({
    model: "gemini-embedding-001",
    contents: docs.map((d) => d.conteudo),
    config: { taskType: "RETRIEVAL_DOCUMENT", outputDimensionality: 768 },
  });
  const linhas = docs.map((d, i) => ({ ...d, entidade_id: e.id, embedding: JSON.stringify(normalizar(resposta.embeddings[i].values)) }));
  await supabase.from("documentos_rag").delete().eq("entidade_id", e.id);
  const { error: erroInsercao } = await supabase.from("documentos_rag").insert(linhas);
  if (erroInsercao) throw erroInsercao;
  console.log(`${e.nome}: ${linhas.length} trechos indexados.`);
}
console.log("Assistente pronto.");
