import { BarraProgresso } from "@/components/atoms";
import { Cartao } from "@/components/molecules";
import { percentual } from "@/lib/formatadores";
import type { Necessidade } from "../modelo";
import { descreverProgresso } from "../tipos";
import { SeloTipoNecessidade } from "./SeloTipoNecessidade";

/** Componente de apresentação: só recebe dados por props e desenha. */
export function CartaoNecessidade({ necessidade, acao }: { necessidade: Necessidade; acao?: React.ReactNode }) {
  const progresso = percentual(necessidade.arrecadado, necessidade.meta);
  return (
    <Cartao>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-tinta">{necessidade.titulo}</h3>
        <SeloTipoNecessidade tipo={necessidade.tipo} />
      </div>
      {necessidade.descricao && <p className="mt-2 text-sm text-apoio">{necessidade.descricao}</p>}
      <div className="mt-4">
        <BarraProgresso valor={progresso} />
      </div>
      <p className="mt-2 text-sm text-tinta/80">
        {descreverProgresso(necessidade)}
        <span className="ml-2 text-suave">({progresso}%)</span>
      </p>
      {necessidade.status === "concluida" && <p className="mt-2 text-sm font-medium text-tinta">Meta atingida. Obrigado!</p>}
      {acao && <div className="mt-4">{acao}</div>}
    </Cartao>
  );
}
