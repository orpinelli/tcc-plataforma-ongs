import { MenuPainel } from "@/components/organisms";
import { ModeloConteudo } from "@/components/templates";

export default function LayoutPainel({ children }: LayoutProps<"/painel">) {
  return (
    <ModeloConteudo>
      <MenuPainel />
      {children}
    </ModeloConteudo>
  );
}
