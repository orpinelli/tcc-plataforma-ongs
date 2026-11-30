import { GoogleGenAI } from "@google/genai";

/**
 * Adapter do provedor de IA: o resto do sistema não conhece o Gemini.
 * Trocar de provedor (OpenAI, Claude...) significa mudar só este arquivo.
 */
const MODELO_EMBEDDING = "gemini-embedding-001";
const DIMENSOES = 768;

let cliente: GoogleGenAI | null = null;

export const iaConfigurada = () => Boolean(process.env.GEMINI_API_KEY);

function obterCliente() {
  cliente ??= new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: process.env.GEMINI_BASE_URL ? { baseUrl: process.env.GEMINI_BASE_URL } : undefined,
  });
  return cliente;
}

/** Vetores com tamanho 1 (necessário para dimensões menores que 3072). */
const normalizar = (v: number[]) => {
  const norma = Math.hypot(...v) || 1;
  return v.map((x) => x / norma);
};

export async function gerarEmbeddings(textos: string[], uso: "documento" | "consulta") {
  const resposta = await obterCliente().models.embedContent({
    model: MODELO_EMBEDDING,
    contents: textos,
    config: { taskType: uso === "documento" ? "RETRIEVAL_DOCUMENT" : "RETRIEVAL_QUERY", outputDimensionality: DIMENSOES },
  });
  return (resposta.embeddings ?? []).map((e) => normalizar(e.values ?? []));
}

export async function gerarResposta(instrucoes: string, prompt: string) {
  const resposta = await obterCliente().models.generateContent({
    model: process.env.GEMINI_MODELO || "gemini-flash-latest",
    contents: prompt,
    config: { systemInstruction: instrucoes, temperature: 0.2, maxOutputTokens: 400 },
  });
  return resposta.text?.trim() ?? "";
}
