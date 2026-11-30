import { ModeloPagina } from "@/components/templates";
import { FormEntidade } from "../components/FormEntidade";
import { exigirEntidadeDoUsuario } from "../acesso";

export async function PerfilEntidadeContainer() {
  const { entidade } = await exigirEntidadeDoUsuario();
  return (
    <ModeloPagina titulo="Dados da entidade" estreito>
      <FormEntidade entidade={entidade} />
    </ModeloPagina>
  );
}
