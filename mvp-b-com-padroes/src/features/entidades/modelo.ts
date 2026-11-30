import type { CorSelo } from "@/components/atoms";

export type StatusEntidade = "pendente" | "aprovada" | "rejeitada";

export type Entidade = {
  id: string;
  donoId: string;
  slug: string;
  nome: string;
  causa: string;
  descricao: string;
  historia: string;
  cidade: string;
  uf: string;
  emailContato: string;
  telefone: string;
  endereco: string;
  latitude: number | null;
  longitude: number | null;
  anoFundacao: number | null;
  site: string;
  logoUrl: string;
  status: StatusEntidade;
};

export type EntidadeResumo = Pick<Entidade, "id" | "slug" | "nome" | "causa" | "descricao" | "cidade" | "uf" | "logoUrl" | "latitude" | "longitude"> & {
  necessidadesAbertas: number;
};

/** Configuração visual de cada status (um único lugar para mudar rótulos e cores). */
export const STATUS_ENTIDADE: Record<StatusEntidade, { rotulo: string; rotuloDono: string; cor: CorSelo }> = {
  pendente: { rotulo: "Pendente", rotuloDono: "Aguardando aprovação", cor: "amarelo" },
  aprovada: { rotulo: "Aprovada", rotuloDono: "Aprovada", cor: "verde" },
  rejeitada: { rotulo: "Rejeitada", rotuloDono: "Rejeitada", cor: "vermelho" },
};
