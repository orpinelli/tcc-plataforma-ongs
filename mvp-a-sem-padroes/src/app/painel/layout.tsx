import Link from "next/link";

export default function LayoutPainel({ children }: LayoutProps<"/painel">) {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-20">
      <nav className="mb-8 flex flex-wrap gap-2 text-sm">
        <Link href="/painel" className="rounded-full border border-borda bg-white px-3 py-1.5 text-tinta/80 hover:border-tinta">
          Resumo
        </Link>
        <Link href="/painel/perfil" className="rounded-full border border-borda bg-white px-3 py-1.5 text-tinta/80 hover:border-tinta">
          Dados da entidade
        </Link>
        <Link href="/painel/necessidades" className="rounded-full border border-borda bg-white px-3 py-1.5 text-tinta/80 hover:border-tinta">
          Necessidades
        </Link>
        <Link href="/painel/campanhas" className="rounded-full border border-borda bg-white px-3 py-1.5 text-tinta/80 hover:border-tinta">
          Campanhas
        </Link>
        <Link href="/painel/novidades" className="rounded-full border border-borda bg-white px-3 py-1.5 text-tinta/80 hover:border-tinta">
          Novidades
        </Link>
        <Link href="/painel/galeria" className="rounded-full border border-borda bg-white px-3 py-1.5 text-tinta/80 hover:border-tinta">
          Galeria
        </Link>
        <Link href="/painel/prestacao-contas" className="rounded-full border border-borda bg-white px-3 py-1.5 text-tinta/80 hover:border-tinta">
          Prestação de contas
        </Link>
      </nav>
      {children}
    </div>
  );
}
