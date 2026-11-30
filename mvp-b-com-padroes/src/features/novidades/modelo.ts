export type Novidade = {
  id: string;
  titulo: string;
  texto: string;
  criadoEm: string;
  /** Preenchido apenas no mural geral, para indicar a ONG autora. */
  entidade?: { nome: string; slug: string };
};

export const QTD_MURAL = 30;
