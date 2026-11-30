"use client";

import { BarraBusca, EstadoVazio } from "@/components/molecules";
import { useFiltroEntidades } from "../hooks/useFiltroEntidades";
import type { EntidadeResumo } from "../modelo";
import { CartaoEntidade } from "./CartaoEntidade";

export function ListaEntidades({ entidades }: { entidades: EntidadeResumo[] }) {
  const { busca, setBusca, causa, setCausa, causas, filtradas } = useFiltroEntidades(entidades);

  return (
    <div>
      <BarraBusca
        busca={busca}
        onBusca={setBusca}
        filtro={causa}
        onFiltro={setCausa}
        opcoes={causas}
        placeholder="Buscar por nome, cidade ou descrição"
        rotuloTodos="Todas as causas"
      />
      {filtradas.length === 0 ? (
        <EstadoVazio mensagem="Nenhuma entidade encontrada." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtradas.map((e) => (
            <CartaoEntidade key={e.id} entidade={e} />
          ))}
        </div>
      )}
    </div>
  );
}
