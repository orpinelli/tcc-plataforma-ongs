import { EstadoVazio } from "@/components/molecules";
import type { Necessidade } from "../modelo";
import { CartaoNecessidade } from "./CartaoNecessidade";

export function ListaNecessidades({ necessidades }: { necessidades: Necessidade[] }) {
  if (necessidades.length === 0) return <EstadoVazio mensagem="Nenhuma necessidade cadastrada no momento." />;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {necessidades.map((n) => (
        <CartaoNecessidade key={n.id} necessidade={n} />
      ))}
    </div>
  );
}
