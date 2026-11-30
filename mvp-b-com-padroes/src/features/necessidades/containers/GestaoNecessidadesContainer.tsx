import { EstadoVazio } from "@/components/molecules";
import { ModeloGestao } from "@/components/templates";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { FormNecessidade } from "../components/FormNecessidade";
import { ItemGestaoNecessidade } from "../components/ItemGestaoNecessidade";
import { repositorioNecessidades } from "../repositorio";

/** Container: busca os dados e entrega para os componentes de apresentação. */
export async function GestaoNecessidadesContainer() {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const necessidades = await repositorioNecessidades(db).listarDaEntidade(entidade.id);

  return (
    <ModeloGestao
      formulario={<FormNecessidade />}
      lista={
        <div className="space-y-3">
          {necessidades.length === 0 && <EstadoVazio mensagem="Nenhuma necessidade cadastrada." />}
          {necessidades.map((n) => (
            <ItemGestaoNecessidade key={n.id} necessidade={n} />
          ))}
        </div>
      }
    />
  );
}
