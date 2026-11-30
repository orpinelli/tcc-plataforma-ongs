import { NextResponse, type NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@/lib/supabase/server";

// Recria os trechos do assistente (RAG) de uma entidade depois de qualquer alteração.
export async function POST(request: NextRequest) {
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ ok: false, motivo: "sem GEMINI_API_KEY" });

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ erro: "Não autenticado." }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  let entidade;
  if (body.entidadeId) {
    const { data: perfil } = await supabase.from("perfis").select("papel").eq("id", user.id).single();
    if (perfil?.papel !== "admin") return NextResponse.json({ erro: "Sem permissão." }, { status: 403 });
    ({ data: entidade } = await supabase.from("entidades").select("*").eq("id", body.entidadeId).maybeSingle());
  } else {
    ({ data: entidade } = await supabase.from("entidades").select("*").eq("dono_id", user.id).maybeSingle());
  }
  if (!entidade) return NextResponse.json({ erro: "Entidade não encontrada." }, { status: 404 });

  const { data: necessidades } = await supabase.from("necessidades").select("*").eq("entidade_id", entidade.id);
  const { data: prestacoes } = await supabase.from("prestacoes_contas").select("*").eq("entidade_id", entidade.id).order("data");

  const local = entidade.uf ? entidade.cidade + "-" + entidade.uf : entidade.cidade;
  const textos: { origem: string; conteudo: string }[] = [
    {
      origem: "entidade",
      conteudo:
        "Entidade: " + entidade.nome + ". Causa: " + entidade.causa + ". Local: " + local + ". " + entidade.descricao + " História: " + entidade.historia +
        " Contato: " + entidade.email_contato + " " + entidade.telefone + ". Página: /" + entidade.slug + ".",
    },
  ];
  for (const n of necessidades ?? []) {
    let meta, arrecadado;
    if (n.tipo === "dinheiro") {
      meta = Number(n.meta).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
      arrecadado = Number(n.arrecadado).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    } else if (n.tipo === "voluntariado") {
      meta = Number(n.meta).toLocaleString("pt-BR") + " voluntários";
      arrecadado = Number(n.arrecadado).toLocaleString("pt-BR") + " voluntários";
    } else {
      meta = Number(n.meta).toLocaleString("pt-BR") + " " + n.unidade;
      arrecadado = Number(n.arrecadado).toLocaleString("pt-BR") + " " + n.unidade;
    }
    textos.push({
      origem: "necessidade",
      conteudo:
        "Necessidade da entidade " + entidade.nome + " (" + local + "): " + n.titulo + ". Tipo: " + n.tipo + ". " + n.descricao + " Meta: " + meta +
        ". Arrecadado: " + arrecadado + ". Situação: " + (n.status === "aberta" ? "aberta, ainda precisa de ajuda" : "concluída, meta atingida") + ".",
    });
  }
  if (prestacoes && prestacoes.length > 0) {
    let total = 0;
    const itens = [];
    for (const p of prestacoes) {
      total += Number(p.valor);
      itens.push(p.data + ": " + p.descricao + " (" + p.categoria + ") " + Number(p.valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));
    }
    textos.push({
      origem: "prestacao",
      conteudo:
        "Prestação de contas da entidade " + entidade.nome + ": total aplicado " + total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
        ". Gastos: " + itens.join("; ") + ".",
    });
  }

  try {
    const ia = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: process.env.GEMINI_BASE_URL ? { baseUrl: process.env.GEMINI_BASE_URL } : undefined,
    });
    const emb = await ia.models.embedContent({
      model: "gemini-embedding-001",
      contents: textos.map((t) => t.conteudo),
      config: { taskType: "RETRIEVAL_DOCUMENT", outputDimensionality: 768 },
    });
    const linhas = textos.map((t, i) => {
      const valores = emb.embeddings?.[i]?.values ?? [];
      let norma = 0;
      for (const v of valores) norma += v * v;
      norma = Math.sqrt(norma) || 1;
      return { ...t, entidade_id: entidade.id, embedding: JSON.stringify(valores.map((v) => v / norma)) };
    });
    await supabase.from("documentos_rag").delete().eq("entidade_id", entidade.id);
    const { error } = await supabase.from("documentos_rag").insert(linhas);
    if (error) throw error;
    return NextResponse.json({ ok: true, trechos: linhas.length });
  } catch (e) {
    console.error("Erro ao indexar:", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
