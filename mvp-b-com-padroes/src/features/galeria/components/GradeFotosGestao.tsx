import { BotaoConfirmar, EstadoVazio } from "@/components/molecules";
import { excluirFoto } from "../actions";
import type { Foto } from "../modelo";

export function GradeFotosGestao({ fotos }: { fotos: Foto[] }) {
  if (fotos.length === 0) return <EstadoVazio mensagem="Nenhuma foto enviada." />;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {fotos.map((f) => (
        <figure key={f.id} className="overflow-hidden rounded-2xl border border-borda bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f.url} alt={f.legenda} className="aspect-[4/3] w-full object-cover" />
          <figcaption className="flex items-center justify-between gap-2 p-3 text-xs text-apoio">
            <span className="truncate">{f.legenda || "Sem legenda"}</span>
            <div className="shrink-0">
              <BotaoConfirmar acao={excluirFoto.bind(null, f.id)} pergunta="Excluir esta foto?" variante="perigo">
                Excluir
              </BotaoConfirmar>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
