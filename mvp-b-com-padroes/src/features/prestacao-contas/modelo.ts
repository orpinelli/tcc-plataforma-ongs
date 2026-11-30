export const CATEGORIAS = ["Alimentação", "Saúde", "Educação", "Manutenção", "Outros"] as const;

export type Prestacao = {
  id: string;
  data: string;
  descricao: string;
  categoria: string;
  valor: number;
};
