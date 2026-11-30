import { BotaoConfirmar } from "@/components/molecules";
import { ModeloGestao } from "@/components/templates";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { excluirPrestacao } from "../actions";
import { FormPrestacao } from "../components/FormPrestacao";
import { TabelaPrestacoes } from "../components/TabelaPrestacoes";
import { repositorioPrestacoes } from "../repositorio";

export async function GestaoPrestacoesContainer() {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const prestacoes = await repositorioPrestacoes(db).listarDaEntidade(entidade.id);

  return (
    <ModeloGestao
      formulario={<FormPrestacao />}
      lista={
        <TabelaPrestacoes
          prestacoes={prestacoes}
          mensagemVazia="Nenhum gasto registrado."
          acoes={(p) => (
            <BotaoConfirmar acao={excluirPrestacao.bind(null, p.id)} pergunta={`Excluir o registro "${p.descricao}"?`} variante="perigo">
              Excluir
            </BotaoConfirmar>
          )}
        />
      }
    />
  );
}
