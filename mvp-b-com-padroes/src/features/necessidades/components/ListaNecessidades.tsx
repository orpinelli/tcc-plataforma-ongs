import { EstadoVazio } from "@/components/molecules";
import type { Necessidade } from "../modelo";
import { CartaoNecessidade } from "./CartaoNecessidade";

type Props = { necessidades: Necessidade[]; acao?: (n: Necessidade) => React.ReactNode };

/** `acao` permite que outra feature (ex.: doações) acrescente um botão ao cartão sem acoplamento. */
export function ListaNecessidades({ necessidades, acao }: Props) {
  if (necessidades.length === 0) return <EstadoVazio mensagem="Nenhuma necessidade cadastrada no momento." />;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {necessidades.map((n) => (
        <CartaoNecessidade key={n.id} necessidade={n} acao={acao?.(n)} />
      ))}
    </div>
  );
}
