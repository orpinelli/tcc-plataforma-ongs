import { ModeloGestao } from "@/components/templates";
import { exigirEntidadeDoUsuario } from "@/features/entidades/acesso";
import { FormFoto } from "../components/FormFoto";
import { GradeFotosGestao } from "../components/GradeFotosGestao";
import { repositorioGaleria } from "../repositorio";

export async function GestaoGaleriaContainer() {
  const { entidade, db } = await exigirEntidadeDoUsuario();
  const fotos = await repositorioGaleria(db).listarDaEntidade(entidade.id);
  return <ModeloGestao formulario={<FormFoto />} lista={<GradeFotosGestao fotos={fotos} />} />;
}
