/** Tipos e limites do teste de carga (usados também no navegador). */
export const LIMITES = { usuarios: [10, 25, 50, 100], duracoes: [15, 30], intervaloMinimoS: 120 };

export type Estatisticas = { requisicoes: number; erros: number; rps: number; mediaMs: number; p50Ms: number; p95Ms: number; p99Ms: number };
export type ResultadoMvp = Estatisticas & {
  porRota: ({ rota: string } & Estatisticas)[];
  linhaDoTempo: { segundo: number; requisicoes: number; p95Ms: number }[];
};
export type ResultadoCarga = { usuarios: number; duracaoS: number; A: ResultadoMvp; B: ResultadoMvp };
export type TesteSalvo = { id: number; criado_em: string; usuarios: number; duracao_s: number; resultado: ResultadoCarga };

