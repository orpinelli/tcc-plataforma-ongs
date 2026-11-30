import { ModeloPagina } from "@/components/templates";
import { GestaoNecessidadesContainer } from "@/features/necessidades/containers/GestaoNecessidadesContainer";

export default function Necessidades() {
  return (
    <ModeloPagina titulo="Necessidades">
      <GestaoNecessidadesContainer />
    </ModeloPagina>
  );
}
