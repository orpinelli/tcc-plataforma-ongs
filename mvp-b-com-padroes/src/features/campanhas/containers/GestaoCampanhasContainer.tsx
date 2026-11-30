import { BotaoConfirmar } from "@/components/molecules";
import { ModeloGestao } from "@/components/templates";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { excluirCampanha } from "../actions";
import { FormCampanha } from "../components/FormCampanha";
import { ListaCampanhas } from "../components/ListaCampanhas";
import { repositorioCampanhas } from "../repositorio";

export async function GestaoCampanhasContainer() {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const campanhas = await repositorioCampanhas(db).listarDaEntidade(entidade.id);
  return (
    <ModeloGestao
      formulario={<FormCampanha />}
      lista={
        <ListaCampanhas
          campanhas={campanhas}
          mensagemVazia="Nenhuma campanha criada."
          acao={(c) => (
            <BotaoConfirmar acao={excluirCampanha.bind(null, c.id)} pergunta={`Excluir a campanha "${c.titulo}"?`} variante="perigo">
              Excluir
            </BotaoConfirmar>
          )}
        />
      }
    />
  );
}
