import { EstadoVazio } from "@/components/molecules";
import type { Campanha } from "../modelo";
import { CartaoCampanha } from "./CartaoCampanha";

type Props = { campanhas: Campanha[]; mensagemVazia?: string; acao?: (c: Campanha) => React.ReactNode };

/** Usada na página pública (sem ações) e no painel (com o botão de excluir). */
export function ListaCampanhas({ campanhas, mensagemVazia, acao }: Props) {
  if (campanhas.length === 0) return mensagemVazia ? <EstadoVazio mensagem={mensagemVazia} /> : null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {campanhas.map((c) => (
        <CartaoCampanha key={c.id} campanha={c} acao={acao?.(c)} />
      ))}
    </div>
  );
}
