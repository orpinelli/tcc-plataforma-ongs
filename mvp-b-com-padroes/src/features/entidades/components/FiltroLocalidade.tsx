import { Botao, Selecao } from "@/components/atoms";

type Props = {
  uf: string;
  ufs: string[];
  aoMudarUf: (uf: string) => void;
  cidade: string;
  cidades: string[];
  aoMudarCidade: (cidade: string) => void;
  estados: [string, number][];
  pertoAtivo: boolean;
  aoAlternarPerto: () => void;
};

const chip = (ativo: boolean) =>
  ativo
    ? "rounded-full border border-tinta bg-tinta px-3 py-1 text-xs font-medium text-white"
    : "rounded-full border border-borda bg-white px-3 py-1 text-xs font-medium text-apoio hover:border-tinta";

/** Estado, cidade, "Perto de mim" e atalhos com a quantidade de ONGs por estado. */
export function FiltroLocalidade({ uf, ufs, aoMudarUf, cidade, cidades, aoMudarCidade, estados, pertoAtivo, aoAlternarPerto }: Props) {
  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Selecao value={uf} onChange={(e) => aoMudarUf(e.target.value)} aria-label="Filtrar por estado" className="sm:w-48">
          <option value="">Todos os estados</option>
          {ufs.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </Selecao>
        <Selecao value={cidade} onChange={(e) => aoMudarCidade(e.target.value)} disabled={!uf} aria-label="Filtrar por cidade" className="sm:w-64">
          <option value="">Todas as cidades</option>
          {cidades.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Selecao>
        <Botao variante={pertoAtivo ? "primario" : "secundario"} aria-pressed={pertoAtivo} onClick={aoAlternarPerto}>
          {pertoAtivo ? "Perto de mim ✓" : "Perto de mim"}
        </Botao>
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {estados.map(([u, quantidade]) => (
          <button key={u} onClick={() => aoMudarUf(uf === u ? "" : u)} aria-pressed={uf === u} className={chip(uf === u)}>
            {u} · {quantidade}
          </button>
        ))}
      </div>
    </>
  );
}
