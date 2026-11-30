import type { Mvp } from "./dados";

export type Resumo = {
  geradoEm: string;
  visitas: { mvp: Mvp; total: number; paginas: number }[];
  visitasPorDia: { mvp: Mvp; dia: string; total: number }[];
  webVitals: { mvp: Mvp; metrica: string; amostras: number; p75: number }[];
  assistente?: { mvp: Mvp; perguntas: number; duracao_media_ms: number; taxa_sucesso: number; fontes_media: number }[];
  carregamento?: { mvp: Mvp; rota: string; amostras: number; mediana_ms: number; p75_ms: number }[];
  doacoes?: { mvp: Mvp; inicio: number; metodo: number; concluida: number; pix: number; cartao: number; valor_simulado: number }[];
  banco: {
    entidadesAprovadas: number;
    necessidades: number;
    prestacoes: number;
    documentosRag?: number;
    campanhas?: number;
    novidades?: number;
    fotos?: number;
  };
};

/** Lê o resumo agregado do Supabase (função resumo_monitoramento). Atualiza a cada minuto. */
export async function obterResumo(): Promise<Resumo | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !chave) return null;
  try {
    const r = await fetch(`${url}/rest/v1/rpc/resumo_monitoramento`, {
      method: "POST",
      headers: { apikey: chave, Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
      body: "{}",
      next: { revalidate: 60 },
    });
    return r.ok ? ((await r.json()) as Resumo) : null;
  } catch {
    return null;
  }
}

export const URL_MVP: Record<Mvp, string | undefined> = {
  A: process.env.NEXT_PUBLIC_URL_MVP_A,
  B: process.env.NEXT_PUBLIC_URL_MVP_B,
};
