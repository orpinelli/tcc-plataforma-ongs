import { Selo } from "@/components/atoms";
import { Cartao } from "@/components/molecules";
import { formatarLocal } from "@/lib/formatadores";
import type { Entidade } from "../modelo";

export function CabecalhoEntidade({ entidade, acao }: { entidade: Entidade; acao?: React.ReactNode }) {
  return (
    <Cartao className="p-6">
      <div className="flex items-start justify-between gap-4">
        <Selo>{entidade.causa}</Selo>
        {acao}
      </div>
      <h1 className="mt-4 text-[clamp(32px,3vw,52px)] font-medium tracking-[-0.03em] text-tinta">{entidade.nome}</h1>
      <p className="mt-1 text-sm text-suave">{formatarLocal(entidade.cidade, entidade.uf)}</p>
      <p className="mt-4 text-tinta/80">{entidade.descricao}</p>
      {entidade.historia && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-tinta">Nossa história</h2>
          <p className="mt-2 whitespace-pre-line text-tinta/80">{entidade.historia}</p>
        </div>
      )}
      <div className="mt-6 flex flex-wrap gap-4 text-sm text-apoio">
        {entidade.emailContato && <span>E-mail: {entidade.emailContato}</span>}
        {entidade.telefone && <span>Telefone: {entidade.telefone}</span>}
      </div>
    </Cartao>
  );
}
