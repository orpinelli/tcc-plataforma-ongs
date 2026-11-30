import type { EntidadeResumo } from "@/features/entidades/modelo";

/** Números reais da plataforma, exibidos na página inicial. */
export type EstatisticasPublicas = {
  ongsAprovadas: number;
  necessidadesAbertas: number;
  totalPrestado: number;
  causas: { causa: string; quantidade: number }[];
  destaques: EntidadeResumo[];
};
