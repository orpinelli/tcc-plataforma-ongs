import { MenuPainel } from "@/components/organisms";

export default function LayoutPainel({ children }: LayoutProps<"/painel">) {
  return (
    <div>
      <MenuPainel />
      {children}
    </div>
  );
}
