import { BarraProgresso, Selo } from "@/components/atoms";
import { Cartao } from "@/components/molecules";
import { formatarData, formatarMoeda, percentual } from "@/lib/formatadores";
import { descreverPrazo, diasRestantes, type Campanha } from "../modelo";

export function CartaoCampanha({ campanha, acao }: { campanha: Campanha; acao?: React.ReactNode }) {
  const progresso = percentual(campanha.arrecadado, campanha.meta);
  const prazo = descreverPrazo(diasRestantes(campanha.terminaEm));
  return (
    <Cartao>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-tinta">{campanha.titulo}</h3>
        <span className="shrink-0">
          <Selo cor={prazo.cor}>{prazo.texto}</Selo>
        </span>
      </div>
      {campanha.descricao && <p className="mt-2 text-sm text-apoio">{campanha.descricao}</p>}
      <div className="mt-4">
        <BarraProgresso valor={progresso} />
      </div>
      <p className="mt-2 text-sm text-tinta/80">
        {formatarMoeda(campanha.arrecadado)} de {formatarMoeda(campanha.meta)}
        <span className="ml-2 text-suave">({progresso}%)</span>
      </p>
      <p className="mt-1 text-xs text-suave">Termina em {formatarData(campanha.terminaEm)}</p>
      {acao && <div className="mt-4">{acao}</div>}
    </Cartao>
  );
}
