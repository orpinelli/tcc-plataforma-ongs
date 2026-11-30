import { ModeloPagina } from "@/components/templates";
import { GestaoCampanhasContainer } from "@/features/campanhas/containers/GestaoCampanhasContainer";

export default function Campanhas() {
  return (
    <ModeloPagina titulo="Campanhas">
      <GestaoCampanhasContainer />
    </ModeloPagina>
  );
}
