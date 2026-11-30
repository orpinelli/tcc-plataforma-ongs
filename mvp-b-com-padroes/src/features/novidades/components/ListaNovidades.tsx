import { EstadoVazio } from "@/components/molecules";
import type { Novidade } from "../modelo";
import { CartaoNovidade } from "./CartaoNovidade";

type Props = { novidades: Novidade[]; mensagemVazia?: string; acao?: (n: Novidade) => React.ReactNode; className?: string };

/** Usada no mural geral, na página da ONG e no painel. */
export function ListaNovidades({ novidades, mensagemVazia, acao, className = "" }: Props) {
  if (novidades.length === 0) return mensagemVazia ? <EstadoVazio mensagem={mensagemVazia} /> : null;
  return (
    <div className={`space-y-4 ${className}`}>
      {novidades.map((n) => (
        <CartaoNovidade key={n.id} novidade={n} acao={acao?.(n)} />
      ))}
    </div>
  );
}
