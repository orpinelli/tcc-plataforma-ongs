import { ModeloPagina } from "@/components/templates";
import { GestaoNovidadesContainer } from "@/features/novidades/containers/GestaoNovidadesContainer";

export default function NovidadesPainel() {
  return (
    <ModeloPagina titulo="Novidades">
      <GestaoNovidadesContainer />
    </ModeloPagina>
  );
}
