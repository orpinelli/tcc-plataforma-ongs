import type { Mvp } from "./dados";

/** Projetos na Vercel (identificadores públicos; o token fica só na variável de ambiente). */
export const PROJETOS: Record<Mvp | "painel", { id: string; nome: string }> = {
  A: { id: process.env.VERCEL_PROJETO_A ?? "prj_BdBoUQ9HXHSFqZ9FiAUhh1qW4VmC", nome: "MVP A" },
  B: { id: process.env.VERCEL_PROJETO_B ?? "prj_dvTli4jY2G1LivqSZNGJ416YUmsd", nome: "MVP B" },
  painel: { id: process.env.VERCEL_PROJETO_PAINEL ?? "prj_PTnEZ1Zh7RSI1rXIoKga2hB9ru85", nome: "Painel" },
};
const TIME = process.env.VERCEL_TEAM_ID ?? "team_SPTZSm8lm8IE4ULiQXw2WyIg";

export type Deploy = { id: string; criadoEm: number; prontoEm?: number; duracaoBuildS?: number; estado: string; commit: string; sha: string };

type Bruto = { uid: string; createdAt: number; buildingAt?: number; ready?: number; state?: string; readyState?: string; meta?: Record<string, string> };

export const vercelConfigurada = () => Boolean(process.env.VERCEL_TOKEN);

/** Últimos deploys de produção do projeto (API REST da Vercel, cache de 5 minutos). */
export async function listarDeploys(projeto: string, limite = 20): Promise<Deploy[] | null> {
  const token = process.env.VERCEL_TOKEN;
  if (!token) return null;
  const url = `https://api.vercel.com/v6/deployments?projectId=${projeto}&teamId=${TIME}&target=production&limit=${limite}`;
  try {
    const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, next: { revalidate: 300 } });
    if (!r.ok) return null;
    const { deployments } = (await r.json()) as { deployments: Bruto[] };
    return deployments.map((d) => ({
      id: d.uid,
      criadoEm: d.createdAt,
      prontoEm: d.ready,
      duracaoBuildS: d.ready && d.buildingAt ? Math.round((d.ready - d.buildingAt) / 1000) : undefined,
      estado: d.state ?? d.readyState ?? "",
      commit: (d.meta?.githubCommitMessage ?? "").split("\n")[0],
      sha: (d.meta?.githubCommitSha ?? "").slice(0, 7),
    }));
  } catch {
    return null;
  }
}

export function tempoDecorrido(ms: number) {
  const min = Math.round((Date.now() - ms) / 60000);
  if (min < 60) return `há ${min} min`;
  const h = Math.round(min / 60);
  if (h < 48) return `há ${h} h`;
  return `há ${Math.round(h / 24)} dias`;
}
