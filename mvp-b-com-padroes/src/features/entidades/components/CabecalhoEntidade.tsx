import { Avatar, Selo } from "@/components/atoms";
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
      <div className="mt-4 flex items-center gap-4">
        <Avatar imagem={entidade.logoUrl} nome={entidade.nome} tamanho="g" />
        <h1 className="text-[clamp(32px,3vw,52px)] font-medium tracking-[-0.03em] text-tinta">{entidade.nome}</h1>
      </div>
      <p className="mt-1 text-sm text-suave">{formatarLocal(entidade.cidade, entidade.uf)}</p>
      <p className="mt-4 text-tinta/80">{entidade.descricao}</p>
    </Cartao>
  );
}
