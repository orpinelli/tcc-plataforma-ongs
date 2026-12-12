"use client";

import { BarraBusca, EstadoVazio } from "@/components/molecules";
import { Alerta } from "@/components/atoms";
import { useLocalizacaoUsuario } from "@/hooks/useLocalizacaoUsuario";
import { pluralizar } from "@/lib/formatadores";
import { useFiltroEntidades } from "../hooks/useFiltroEntidades";
import type { EntidadeResumo } from "../modelo";
import { CartaoEntidade } from "./CartaoEntidade";
import { FiltroLocalidade } from "./FiltroLocalidade";

export function ListaEntidades({ entidades }: { entidades: EntidadeResumo[] }) {
  const local = useLocalizacaoUsuario();
  const f = useFiltroEntidades(entidades, local.posicao);

  const onde = f.cidade ? ` em ${f.cidade} - ${f.uf}` : f.uf ? ` em ${f.uf}` : "";
  const resumo = `${pluralizar(f.filtradas.length, "organização encontrada", "organizações encontradas")}${onde}${local.posicao ? " · ordenadas pela distância até você" : ""}`;

  return (
    <div>
      <BarraBusca
        busca={f.busca}
        onBusca={f.setBusca}
        filtro={f.causa}
        onFiltro={f.setCausa}
        opcoes={f.causas}
        placeholder="Buscar por nome, cidade ou descrição"
        rotuloTodos="Todas as causas"
      />
      <FiltroLocalidade
        uf={f.uf}
        ufs={f.ufs}
        aoMudarUf={f.setUf}
        cidade={f.cidade}
        cidades={f.cidades}
        aoMudarCidade={f.setCidade}
        estados={f.estados}
        pertoAtivo={local.posicao !== null}
        aoAlternarPerto={local.alternar}
      />
      <div className="mb-4">{local.erro ? <Alerta>{local.erro}</Alerta> : <p className="text-sm text-apoio">{resumo}</p>}</div>
      {f.filtradas.length === 0 ? (
        <EstadoVazio mensagem="Nenhuma entidade encontrada." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {f.filtradas.map((e) => (
            <CartaoEntidade key={e.id} entidade={e} distanciaKm={e.distanciaKm} />
          ))}
        </div>
      )}
    </div>
  );
}
