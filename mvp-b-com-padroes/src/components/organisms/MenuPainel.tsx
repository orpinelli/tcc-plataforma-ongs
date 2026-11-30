import Link from "next/link";

const itens = [
  { href: "/painel", rotulo: "Resumo" },
  { href: "/painel/perfil", rotulo: "Dados da entidade" },
  { href: "/painel/necessidades", rotulo: "Necessidades" },
  { href: "/painel/prestacao-contas", rotulo: "Prestação de contas" },
];

export function MenuPainel() {
  return (
    <nav className="mb-6 flex flex-wrap gap-2 text-sm">
      {itens.map((item) => (
        <Link key={item.href} href={item.href} className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-gray-700 hover:border-emerald-300">
          {item.rotulo}
        </Link>
      ))}
    </nav>
  );
}
