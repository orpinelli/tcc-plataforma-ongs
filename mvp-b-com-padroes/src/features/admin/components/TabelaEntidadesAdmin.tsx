import Link from "next/link";
import { BotaoConfirmar, Tabela, type Coluna } from "@/components/molecules";
import { SeloStatusEntidade } from "@/features/entidades/components/SeloStatusEntidade";
import type { Entidade } from "@/features/entidades/modelo";
import { formatarLocal } from "@/lib/formatadores";
import { alterarStatusEntidade } from "../actions";

function Acoes({ entidade: e }: { entidade: Entidade }) {
  return (
    <div className="flex justify-end gap-2">
      {e.status !== "aprovada" && <BotaoConfirmar acao={alterarStatusEntidade.bind(null, e.id, "aprovada")}>Aprovar</BotaoConfirmar>}
      {e.status !== "rejeitada" && (
        <BotaoConfirmar acao={alterarStatusEntidade.bind(null, e.id, "rejeitada")} variante="perigo">
          Rejeitar
        </BotaoConfirmar>
      )}
    </div>
  );
}

const colunas: Coluna<Entidade>[] = [
  {
    titulo: "Entidade",
    render: (e) =>
      e.status === "aprovada" ? (
        <Link href={`/${e.slug}`} className="font-medium text-gray-900 hover:underline">
          {e.nome}
        </Link>
      ) : (
        <span className="font-medium text-gray-900">{e.nome}</span>
      ),
  },
  { titulo: "Causa", render: (e) => e.causa },
  { titulo: "Cidade", render: (e) => formatarLocal(e.cidade, e.uf) },
  { titulo: "Status", render: (e) => <SeloStatusEntidade status={e.status} /> },
  { titulo: "Ações", render: (e) => <Acoes entidade={e} />, alinhar: "direita" },
];

export function TabelaEntidadesAdmin({ entidades }: { entidades: Entidade[] }) {
  return <Tabela colunas={colunas} itens={entidades} chave={(e) => e.id} />;
}
