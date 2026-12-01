import type { Mvp } from "./dados";
import { LIMITES, type Estatisticas, type ResultadoCarga, type ResultadoMvp, type TesteSalvo } from "./carga-tipos";
import { URL_MVP } from "./monitoramento";

export { LIMITES, type ResultadoCarga, type TesteSalvo };

/**
 * Teste de carga: N usuários simulados por MVP percorrem o site ao mesmo tempo
 * (início → busca → página de uma ONG → novidades), com pausas como uma pessoa real.
 * Só faz requisições GET: não grava nada nos MVPs e não executa JavaScript (não entra no "Uso real").
 */
type Medida = { rota: string; ms: number; ok: boolean; t: number };

const PADRAO: Record<Mvp, string> = { A: "https://mvp-a-sem-padroes.vercel.app", B: "https://mvp-b-com-padroes.vercel.app" };
const ROTEIRO = ["/", "/entidades", "/[ong]", "/novidades"];
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));
const percentil = (ordenados: number[], p: number) => (ordenados.length ? ordenados[Math.min(ordenados.length - 1, Math.floor((p / 100) * ordenados.length))] : 0);

function estatisticas(medidas: Medida[], duracaoS: number): Estatisticas {
  const tempos = medidas.map((m) => m.ms).sort((a, b) => a - b);
  return {
    requisicoes: medidas.length,
    erros: medidas.filter((m) => !m.ok).length,
    rps: Math.round((medidas.length / duracaoS) * 10) / 10,
    mediaMs: Math.round(tempos.reduce((t, v) => t + v, 0) / (tempos.length || 1)),
    p50Ms: percentil(tempos, 50),
    p95Ms: percentil(tempos, 95),
    p99Ms: percentil(tempos, 99),
  };
}

function resumir(medidas: Medida[], duracaoS: number): ResultadoMvp {
  const segundos = Array.from({ length: duracaoS }, (_, s) => medidas.filter((m) => Math.floor(m.t) === s));
  return {
    ...estatisticas(medidas, duracaoS),
    porRota: ROTEIRO.map((rota) => ({ rota, ...estatisticas(medidas.filter((m) => m.rota === rota), duracaoS) })),
    linhaDoTempo: segundos.map((lista, segundo) => ({ segundo, requisicoes: lista.length, p95Ms: estatisticas(lista, 1).p95Ms })),
  };
}

/** Um usuário: repete o roteiro até acabar o tempo, com pausa de 0,5 a 1,5 s entre páginas. */
async function usuario(base: string, slugs: string[], inicio: number, fim: number, medidas: Medida[]) {
  let passo = 0;
  while (Date.now() < fim) {
    const rota = ROTEIRO[passo++ % ROTEIRO.length];
    const caminho = rota === "/[ong]" ? `/${slugs[Math.floor(Math.random() * slugs.length)] ?? ""}` : rota;
    const t0 = Date.now();
    let ok = false;
    try {
      const r = await fetch(base + caminho, { cache: "no-store", headers: { "user-agent": "TCC-Carga/1.0 (painel do TCC)" }, signal: AbortSignal.timeout(15_000) });
      await r.arrayBuffer();
      ok = r.ok;
    } catch {
      ok = false;
    }
    if (Date.now() <= fim + 15_000) medidas.push({ rota, ms: Date.now() - t0, ok, t: (t0 - inicio) / 1000 });
    await espera(500 + Math.random() * 1000);
  }
}

async function listarSlugs(): Promise<string[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  const r = await fetch(`${url}/rest/v1/entidades?select=slug&status=eq.aprovada`, { headers: { apikey: chave, Authorization: `Bearer ${chave}` }, cache: "no-store" });
  return r.ok ? ((await r.json()) as { slug: string }[]).map((e) => e.slug) : [];
}

/** Roda A e B ao mesmo tempo, com a mesma quantidade de usuários, para comparar nas mesmas condições. */
export async function executarCarga(usuarios: number, duracaoS: number): Promise<ResultadoCarga> {
  const slugs = await listarSlugs();
  const inicio = Date.now();
  const fim = inicio + duracaoS * 1000;
  const medidas: Record<Mvp, Medida[]> = { A: [], B: [] };
  await Promise.all(
    (["A", "B"] as Mvp[]).flatMap((mvp) =>
      Array.from({ length: usuarios }, async (_, i) => {
        await espera((i / usuarios) * 2000); // sobe a carga aos poucos nos 2 primeiros segundos
        await usuario(URL_MVP[mvp] ?? PADRAO[mvp], slugs, inicio, fim, medidas[mvp]);
      }),
    ),
  );
  return { usuarios, duracaoS, A: resumir(medidas.A, duracaoS), B: resumir(medidas.B, duracaoS) };
}

const cabecalhos = () => {
  const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  return { apikey: chave, Authorization: `Bearer ${chave}`, "Content-Type": "application/json" };
};

export async function listarTestes(limite = 10): Promise<TesteSalvo[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return [];
  try {
    const r = await fetch(`${url}/rest/v1/testes_carga?select=*&order=criado_em.desc&limit=${limite}`, { headers: cabecalhos(), cache: "no-store" });
    return r.ok ? ((await r.json()) as TesteSalvo[]).slice(0, limite) : [];
  } catch {
    return [];
  }
}

export async function salvarTeste(r: ResultadoCarga) {
  await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/testes_carga`, {
    method: "POST",
    headers: cabecalhos(),
    body: JSON.stringify({ usuarios: r.usuarios, duracao_s: r.duracaoS, resultado: r }),
  });
}
