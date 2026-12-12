import { Cartao } from "@/components/molecules";
import type { Entidade } from "../modelo";

export function SobreEntidade({ entidade }: { entidade: Entidade }) {
  return (
    <Cartao className="p-6 md:col-span-2">
      <h2 className="text-lg font-semibold text-tinta">Sobre a organização</h2>
      <p className="mt-2 whitespace-pre-line text-tinta/80">{entidade.historia || entidade.descricao}</p>
      {(entidade.anoFundacao || entidade.site) && (
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-apoio">
          {entidade.anoFundacao && <span>Fundada em {entidade.anoFundacao}</span>}
          {entidade.site && (
            <a href={entidade.site} target="_blank" rel="noopener noreferrer" className="font-medium text-tinta hover:underline">
              Visitar o site
            </a>
          )}
        </div>
      )}
    </Cartao>
  );
}
