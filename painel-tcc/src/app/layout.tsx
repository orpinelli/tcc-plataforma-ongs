import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Painel do TCC — MVP A x MVP B",
  description: "Monitoramento e métricas do estudo sobre padrões de projeto no front-end.",
};

const MENU = [
  { href: "/", rotulo: "Visão geral" },
  { href: "/metricas", rotulo: "Métricas de código" },
  { href: "/escalabilidade", rotulo: "Escalabilidade" },
  { href: "/evolucao", rotulo: "Evolução" },
  { href: "/arquitetura", rotulo: "Arquitetura" },
  { href: "/fluxos", rotulo: "Fluxos" },
  { href: "/uso", rotulo: "Uso real" },
  { href: "/entrega", rotulo: "Entrega" },
  { href: "/carga", rotulo: "Teste de carga" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <header className="border-b" style={{ background: "var(--surface-1)", borderColor: "var(--border)" }}>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="font-bold">
              Painel do TCC <span className="font-normal" style={{ color: "var(--text-secondary)" }}>· Padrões de projeto no front-end</span>
            </Link>
            <nav className="flex flex-wrap gap-4 text-sm">
              {MENU.map((m) => (
                <Link key={m.href} href={m.href} className="hover:underline">
                  {m.rotulo}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        <footer className="py-4 text-center text-xs" style={{ color: "var(--text-secondary)" }}>
          TCC MBA USP/Esalq · Plataforma Conecta Social · dados de código gerados por <code>npm run metricas</code>
        </footer>
      </body>
    </html>
  );
}
