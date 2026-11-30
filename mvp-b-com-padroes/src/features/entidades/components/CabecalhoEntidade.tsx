import { Selo } from "@/components/atoms";
import { Cartao } from "@/components/molecules";
import { formatarLocal } from "@/lib/formatadores";
import type { Entidade } from "../modelo";

export function CabecalhoEntidade({ entidade }: { entidade: Entidade }) {
  return (
    <Cartao className="p-6">
      <Selo>{entidade.causa}</Selo>
      <h1 className="mt-3 text-3xl font-bold text-gray-900">{entidade.nome}</h1>
      <p className="mt-1 text-sm text-gray-500">{formatarLocal(entidade.cidade, entidade.uf)}</p>
      <p className="mt-4 text-gray-700">{entidade.descricao}</p>
      {entidade.historia && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-900">Nossa história</h2>
          <p className="mt-2 whitespace-pre-line text-gray-700">{entidade.historia}</p>
        </div>
      )}
      <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-600">
        {entidade.emailContato && <span>E-mail: {entidade.emailContato}</span>}
        {entidade.telefone && <span>Telefone: {entidade.telefone}</span>}
      </div>
    </Cartao>
  );
}
