import type { CorSelo } from "@/components/atoms";

export type Campanha = {
  id: string;
  entidadeId: string;
  titulo: string;
  descricao: string;
  meta: number;
  arrecadado: number;
  terminaEm: string;
};

export const hojeISO = () => new Date().toISOString().slice(0, 10);

/** Dias inteiros entre hoje e a data de término (negativo = encerrada). */
export const diasRestantes = (terminaEm: string, hoje = hojeISO()) => Math.round((Date.parse(terminaEm) - Date.parse(hoje)) / 86_400_000);

/** Texto e cor do selo de prazo, em um único lugar. */
export function descreverPrazo(dias: number): { texto: string; cor: CorSelo } {
  if (dias < 0) return { texto: "Encerrada", cor: "roxo" };
  if (dias === 0) return { texto: "Termina hoje", cor: "verde" };
  if (dias === 1) return { texto: "Falta 1 dia", cor: "verde" };
  return { texto: `Faltam ${dias} dias`, cor: "verde" };
}
