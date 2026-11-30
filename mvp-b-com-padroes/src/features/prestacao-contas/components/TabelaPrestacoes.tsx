import { EstadoVazio, Tabela, type Coluna } from "@/components/molecules";
import { formatarData, formatarMoeda, somar } from "@/lib/formatadores";
import type { Prestacao } from "../modelo";

const colunasBase: Coluna<Prestacao>[] = [
  { titulo: "Data", render: (p) => formatarData(p.data) },
  { titulo: "Descrição", render: (p) => p.descricao },
  { titulo: "Categoria", render: (p) => p.categoria },
  { titulo: "Valor", render: (p) => formatarMoeda(p.valor), alinhar: "direita" },
];

type Props = { prestacoes: Prestacao[]; acoes?: (p: Prestacao) => React.ReactNode; mensagemVazia: string };

/** Usada na página pública e no painel (no painel, recebe a coluna de ações). */
export function TabelaPrestacoes({ prestacoes, acoes, mensagemVazia }: Props) {
  const colunas = acoes ? [...colunasBase, { titulo: "", render: acoes, alinhar: "direita" as const }] : colunasBase;
  return (
    <div>
      <p className="mb-3 text-sm text-gray-600">
        Total aplicado: <strong>{formatarMoeda(somar(prestacoes.map((p) => p.valor)))}</strong>
      </p>
      {prestacoes.length === 0 ? <EstadoVazio mensagem={mensagemVazia} /> : <Tabela colunas={colunas} itens={prestacoes} chave={(p) => p.id} />}
    </div>
  );
}
