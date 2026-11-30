export type OrigemDocumento = "entidade" | "necessidade" | "prestacao";
export type Documento = { origem: OrigemDocumento; conteudo: string };
export type Trecho = { conteudo: string; entidadeNome: string; entidadeSlug: string; similaridade: number };
export type Fonte = { nome: string; slug: string };
