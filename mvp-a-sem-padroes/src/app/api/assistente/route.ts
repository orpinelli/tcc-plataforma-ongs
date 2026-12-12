import { NextResponse, type NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const inicio = Date.now();
  const body = await request.json().catch(() => ({}));
  const pergunta = String(body.pergunta ?? "").trim();

  if (pergunta.length < 3) return NextResponse.json({ erro: "Escreva uma pergunta." }, { status: 400 });
  if (pergunta.length > 300) return NextResponse.json({ erro: "A pergunta deve ter no máximo 300 caracteres." }, { status: 400 });
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ erro: "Assistente indisponível: configure a GEMINI_API_KEY." }, { status: 503 });

  const supabase = await createClient();
  const ia = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: process.env.GEMINI_BASE_URL ? { baseUrl: process.env.GEMINI_BASE_URL } : undefined,
  });

  try {
    const emb = await ia.models.embedContent({
      model: "gemini-embedding-001",
      contents: [pergunta],
      config: { taskType: "RETRIEVAL_QUERY", outputDimensionality: 768 },
    });
    const valores = emb.embeddings?.[0]?.values ?? [];
    let norma = 0;
    for (const v of valores) norma += v * v;
    norma = Math.sqrt(norma) || 1;
    const vetor = valores.map((v) => v / norma);

    const { data: trechos, error } = await supabase.rpc("buscar_documentos", { consulta: JSON.stringify(vetor), limite: 6 });
    if (error) throw error;

    const relevantes = (trechos ?? []).filter((t: { similaridade: number }) => t.similaridade >= 0.3);
    const fontes: { nome: string; slug: string }[] = [];
    for (const t of relevantes) {
      if (!fontes.find((f) => f.slug === t.entidade_slug)) fontes.push({ nome: t.entidade_nome, slug: t.entidade_slug });
    }

    let resposta = "Não encontrei essa informação na plataforma.";
    if (relevantes.length > 0) {
      let contexto = "";
      relevantes.forEach((t: { conteudo: string }, i: number) => {
        contexto += "[" + (i + 1) + "] " + t.conteudo + "\n";
      });
      const geracao = await ia.models.generateContent({
        model: process.env.GEMINI_MODELO || "gemini-3.6-flash",
        contents: "CONTEXTO:\n" + contexto + "\nPERGUNTA: " + pergunta,
        config: {
          systemInstruction:
            "Você é o assistente da plataforma Conecta Social, que reúne ONGs e clubes de serviço. Responda em português, de forma curta e objetiva, usando SOMENTE as informações do CONTEXTO. Cite o nome das entidades. Se a resposta não estiver no contexto, diga que não encontrou essa informação na plataforma. Não invente dados. Escreva em texto simples, sem markdown.",
          temperature: 0.2,
          maxOutputTokens: 2048,
        },
      });
      resposta = geracao.text?.trim() || resposta;
    }

    await supabase.from("perguntas_assistente").insert({ mvp: "A", pergunta, qtd_fontes: fontes.length, duracao_ms: Date.now() - inicio, sucesso: true });
    return NextResponse.json({ resposta, fontes });
  } catch (e) {
    console.error("Erro no assistente:", e);
    await supabase.from("perguntas_assistente").insert({ mvp: "A", pergunta, qtd_fontes: 0, duracao_ms: Date.now() - inicio, sucesso: false });
    return NextResponse.json({ erro: "Não foi possível responder agora. Tente novamente." }, { status: 500 });
  }
}
