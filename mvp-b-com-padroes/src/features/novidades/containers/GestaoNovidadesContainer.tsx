import { BotaoConfirmar } from "@/components/molecules";
import { ModeloGestao } from "@/components/templates";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { excluirNovidade } from "../actions";
import { FormNovidade } from "../components/FormNovidade";
import { ListaNovidades } from "../components/ListaNovidades";
import { repositorioNovidades } from "../repositorio";

export async function GestaoNovidadesContainer() {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const novidades = await repositorioNovidades(db).listarDaEntidade(entidade.id);
  return (
    <ModeloGestao
      formulario={<FormNovidade />}
      lista={
        <ListaNovidades
          novidades={novidades}
          mensagemVazia="Nenhuma novidade publicada."
          acao={(n) => (
            <BotaoConfirmar acao={excluirNovidade.bind(null, n.id)} pergunta={`Excluir a novidade "${n.titulo}"?`} variante="perigo">
              Excluir
            </BotaoConfirmar>
          )}
        />
      }
    />
  );
}
