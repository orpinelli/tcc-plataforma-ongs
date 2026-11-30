import { ModeloPagina } from "@/components/templates";
import { GestaoGaleriaContainer } from "@/features/galeria/containers/GestaoGaleriaContainer";

export default function GaleriaPainel() {
  return (
    <ModeloPagina titulo="Galeria">
      <GestaoGaleriaContainer />
    </ModeloPagina>
  );
}
