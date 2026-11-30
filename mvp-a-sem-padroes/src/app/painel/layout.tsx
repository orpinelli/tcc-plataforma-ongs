import Link from "next/link";

export default function LayoutPainel({ children }: LayoutProps<"/painel">) {
  return (
    <div>
      <nav className="mb-6 flex flex-wrap gap-2 text-sm">
        <Link href="/painel" className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-gray-700 hover:border-emerald-300">
          Resumo
        </Link>
        <Link href="/painel/perfil" className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-gray-700 hover:border-emerald-300">
          Dados da entidade
        </Link>
        <Link href="/painel/necessidades" className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-gray-700 hover:border-emerald-300">
          Necessidades
        </Link>
        <Link href="/painel/prestacao-contas" className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-gray-700 hover:border-emerald-300">
          Prestação de contas
        </Link>
      </nav>
      {children}
    </div>
  );
}
