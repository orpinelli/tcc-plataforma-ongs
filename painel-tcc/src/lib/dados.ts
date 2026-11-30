import dados from "@/dados/metricas.json";

export type Mvp = "A" | "B";
export const NOMES: Record<Mvp, string> = { A: "MVP A — sem padrões", B: "MVP B — com padrões" };
export const CORES: Record<Mvp, string> = { A: "var(--serie-a)", B: "var(--serie-b)" };

type Arquivo = { caminho: string; linhas: number };
export type MetricasMvp = Record<string, number | string> & { listaArquivos: Arquivo[] };
export type Experimento = {
  id: string;
  descricao: string;
  porte: string;
  inicio: string;
  fim: string;
  A: Record<string, number> & { arquivos: string[] };
  B: Record<string, number> & { arquivos: string[] };
};

export const metricas = dados as unknown as {
  geradoEm: string;
  mvps: Record<Mvp, MetricasMvp>;
  escalabilidade?: { experimentos: Experimento[] };
};

export type DefinicaoMetrica = { grupo: string; chave: string; rotulo: string; melhor: "menor" | "maior" | "info"; unidade?: string; ajuda?: string };

export const METRICAS: DefinicaoMetrica[] = [
  { grupo: "Tamanho", chave: "arquivos", rotulo: "Arquivos de código", melhor: "info" },
  { grupo: "Tamanho", chave: "linhasCodigo", rotulo: "Linhas de código", melhor: "info" },
  { grupo: "Tamanho", chave: "mediaLinhasArquivo", rotulo: "Média de linhas por arquivo", melhor: "menor" },
  { grupo: "Tamanho", chave: "maiorArquivo", rotulo: "Maior arquivo (linhas)", melhor: "menor" },
  { grupo: "Tamanho", chave: "arquivosGrandes", rotulo: "Arquivos com mais de 150 linhas", melhor: "menor" },
  { grupo: "Complexidade", chave: "ciclomaticaMedia", rotulo: "Complexidade ciclomática média", melhor: "menor", ajuda: "Caminhos possíveis por função" },
  { grupo: "Complexidade", chave: "ciclomaticaMaxima", rotulo: "Complexidade ciclomática máxima", melhor: "menor" },
  { grupo: "Complexidade", chave: "cognitivaMaxima", rotulo: "Complexidade cognitiva máxima", melhor: "menor", ajuda: "Dificuldade de leitura" },
  { grupo: "Complexidade", chave: "funcoesCognitivaAlta", rotulo: "Funções com complexidade cognitiva acima de 15", melhor: "menor" },
  { grupo: "Duplicação", chave: "percentualDuplicado", rotulo: "Código duplicado", melhor: "menor", unidade: "%" },
  { grupo: "Duplicação", chave: "blocosDuplicados", rotulo: "Blocos duplicados", melhor: "menor" },
  { grupo: "Acoplamento", chave: "mediaDependencias", rotulo: "Dependências internas por arquivo", melhor: "info" },
  { grupo: "Acoplamento", chave: "dependenciasCirculares", rotulo: "Dependências circulares", melhor: "menor" },
  { grupo: "Acoplamento", chave: "arquivosAcessamBanco", rotulo: "Arquivos que acessam o banco", melhor: "menor", ajuda: "Quanto menor, mais isolada a camada de dados" },
  { grupo: "Reuso", chave: "componentesReutilizados", rotulo: "Componentes usados em 2 ou mais arquivos", melhor: "maior" },
  { grupo: "Reuso", chave: "maiorReuso", rotulo: "Uso do arquivo mais reutilizado", melhor: "maior" },
];

export const METRICAS_ESCALA: DefinicaoMetrica[] = [
  { grupo: "Escalabilidade", chave: "arquivosAlterados", rotulo: "Arquivos alterados", melhor: "menor" },
  { grupo: "Escalabilidade", chave: "arquivosNovos", rotulo: "Arquivos novos", melhor: "info" },
  { grupo: "Escalabilidade", chave: "trechosAlterados", rotulo: "Trechos de código alterados", melhor: "menor" },
  { grupo: "Escalabilidade", chave: "linhasAdicionadas", rotulo: "Linhas adicionadas", melhor: "menor" },
  { grupo: "Escalabilidade", chave: "linhasRemovidas", rotulo: "Linhas removidas", melhor: "menor" },
];

export function vencedor(m: DefinicaoMetrica, a: number, b: number): Mvp | null {
  if (m.melhor === "info" || a === b) return null;
  return (m.melhor === "menor" ? b < a : b > a) ? "B" : "A";
}

export const formatar = (v: number | undefined, unidade = "") => (typeof v === "number" ? v.toLocaleString("pt-BR") + unidade : "—");

export function placar() {
  const p = { A: 0, B: 0, empate: 0 };
  for (const m of METRICAS) {
    const v = vencedor(m, Number(metricas.mvps.A[m.chave]), Number(metricas.mvps.B[m.chave]));
    if (v) p[v]++;
    else p.empate++;
  }
  return p;
}
