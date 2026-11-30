import Link from "next/link";

const itens = [
  { href: "/painel", rotulo: "Resumo" },
  { href: "/painel/perfil", rotulo: "Dados da entidade" },
  { href: "/painel/necessidades", rotulo: "Necessidades" },
  { href: "/painel/campanhas", rotulo: "Campanhas" },
  { href: "/painel/novidades", rotulo: "Novidades" },
  { href: "/painel/galeria", rotulo: "Galeria" },
  { href: "/painel/prestacao-contas", rotulo: "Prestação de contas" },
];

export function MenuPainel() {
  return (
    <nav className="mb-8 flex flex-wrap gap-2 text-sm">
      {itens.map((item) => (
        <Link key={item.href} href={item.href} className="rounded-full border border-borda bg-white px-3 py-1.5 text-tinta/80 hover:border-tinta">
          {item.rotulo}
        </Link>
      ))}
    </nav>
  );
}
