export type Coluna<T> = {
  titulo: string;
  render: (item: T) => React.ReactNode;
  alinhar?: "esquerda" | "direita";
};

type Props<T> = { colunas: Coluna<T>[]; itens: T[]; chave: (item: T) => string };

/** Tabela genérica: recebe a definição das colunas e a lista de itens. */
export function Tabela<T>({ colunas, itens, chave }: Props<T>) {
  const alinhamento = (c: Coluna<T>) => (c.alinhar === "direita" ? "text-right" : "");
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            {colunas.map((c) => (
              <th key={c.titulo} className={`px-4 py-2 font-medium ${alinhamento(c)}`}>
                {c.titulo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr key={chave(item)} className="border-t border-gray-100">
              {colunas.map((c) => (
                <td key={c.titulo} className={`px-4 py-2 ${alinhamento(c)}`}>
                  {c.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
