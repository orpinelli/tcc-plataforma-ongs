import type { TipoNecessidade } from "./tipos";

export type StatusNecessidade = "aberta" | "concluida";

export type Necessidade = {
  id: string;
  entidadeId: string;
  tipo: TipoNecessidade;
  titulo: string;
  descricao: string;
  meta: number;
  arrecadado: number;
  unidade: string;
  status: StatusNecessidade;
};
