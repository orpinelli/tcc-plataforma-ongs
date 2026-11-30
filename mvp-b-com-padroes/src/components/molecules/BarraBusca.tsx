import { Campo, Selecao } from "../atoms";

type Props = {
  busca: string;
  onBusca: (valor: string) => void;
  filtro: string;
  onFiltro: (valor: string) => void;
  opcoes: string[];
  placeholder: string;
  rotuloTodos: string;
};

export function BarraBusca({ busca, onBusca, filtro, onFiltro, opcoes, placeholder, rotuloTodos }: Props) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row">
      <Campo value={busca} onChange={(e) => onBusca(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      <Selecao value={filtro} onChange={(e) => onFiltro(e.target.value)} aria-label="Filtrar" className="sm:w-56">
        <option value="">{rotuloTodos}</option>
        {opcoes.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </Selecao>
    </div>
  );
}
