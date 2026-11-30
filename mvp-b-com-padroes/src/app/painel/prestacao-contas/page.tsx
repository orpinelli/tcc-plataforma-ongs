import { ModeloPagina } from "@/components/templates";
import { GestaoPrestacoesContainer } from "@/features/prestacao-contas/containers/GestaoPrestacoesContainer";

export default function PrestacaoContas() {
  return (
    <ModeloPagina titulo="Prestação de contas">
      <GestaoPrestacoesContainer />
    </ModeloPagina>
  );
}
