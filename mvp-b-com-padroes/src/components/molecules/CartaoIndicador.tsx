import { Cartao } from "./Cartao";

export function CartaoIndicador({ rotulo, valor }: { rotulo: string; valor: React.ReactNode }) {
  return (
    <Cartao>
      <p className="text-sm text-gray-500">{rotulo}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{valor}</p>
    </Cartao>
  );
}

export function GradeIndicadores({ children }: { children: React.ReactNode }) {
  return <div className="mt-6 grid gap-4 sm:grid-cols-3">{children}</div>;
}
