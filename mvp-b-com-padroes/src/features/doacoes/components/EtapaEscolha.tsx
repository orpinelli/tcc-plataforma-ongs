import { METODOS, VALORES_SUGERIDOS, type Metodo } from "../modelo";

type Props = { valor: number; aoEscolherValor: (v: number) => void; aoEscolherMetodo: (m: Metodo) => void };

const chip = (ativo: boolean) =>
  ativo
    ? "rounded-full border border-tinta bg-tinta py-2 text-sm font-medium text-white"
    : "rounded-full border border-borda bg-white py-2 text-sm font-medium text-tinta hover:border-tinta";

export function EtapaEscolha({ valor, aoEscolherValor, aoEscolherMetodo }: Props) {
  return (
    <div className="mt-6">
      <p className="text-sm font-medium text-tinta">Quanto você quer doar?</p>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {VALORES_SUGERIDOS.map((v) => (
          <button key={v} onClick={() => aoEscolherValor(v)} aria-pressed={valor === v} className={chip(valor === v)}>
            R$ {v}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm font-medium text-tinta">Como você quer pagar?</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {(Object.keys(METODOS) as Metodo[]).map((m) => (
          <button key={m} onClick={() => aoEscolherMetodo(m)} className="rounded-2xl border border-borda p-4 text-left hover:border-tinta">
            <span className="block font-medium text-tinta">{METODOS[m].rotulo}</span>
            <span className="mt-1 block text-xs text-apoio">{METODOS[m].detalhe}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
