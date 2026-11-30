/** Strategy: cada meio de pagamento simulado descreve a si mesmo. */
export const METODOS = {
  pix: { rotulo: "Pix", detalhe: "Pagamento instantâneo", nomeNaFrase: "Pix" },
  cartao: { rotulo: "Cartão de crédito", detalhe: "Visa, Master e Elo", nomeNaFrase: "cartão de crédito" },
} as const;

export type Metodo = keyof typeof METODOS;
export type EtapaFluxo = "escolha" | Metodo | "concluida";
export type EtapaFunil = "inicio" | "metodo" | "concluida";

export const VALORES_SUGERIDOS = [20, 50, 100, 200];
export const VALOR_PADRAO = 50;

export type EventoDoacao = { necessidadeId: string; etapa: EtapaFunil; metodo: Metodo | ""; valor: number };
