import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Monitoramento } from "@/monitoramento/Monitoramento";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Conecta ONGs - MVP A",
  description: "Plataforma para ONGs divulgarem suas necessidades e prestarem contas.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let papel = null;
  if (user) {
    const { data } = await supabase.from("perfis").select("papel").eq("id", user.id).single();
    papel = data?.papel;
  }

  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Monitoramento />
        <header className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold text-emerald-700">
              Conecta ONGs <span className="ml-1 rounded bg-sky-100 px-1.5 py-0.5 text-xs font-medium text-sky-800">MVP A</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/" className="text-gray-700 hover:text-emerald-700">
                Entidades
              </Link>
              {user && (
                <Link href="/painel" className="text-gray-700 hover:text-emerald-700">
                  Meu painel
                </Link>
              )}
              {papel === "admin" && (
                <Link href="/admin" className="text-gray-700 hover:text-emerald-700">
                  Administração
                </Link>
              )}
              {user ? (
                <form action="/sair" method="post">
                  <button className="rounded-md border border-gray-300 px-3 py-1.5 text-gray-700 hover:bg-gray-50">Sair</button>
                </form>
              ) : (
                <Link href="/entrar" className="rounded-md bg-emerald-600 px-3 py-1.5 font-medium text-white hover:bg-emerald-700">
                  Entrar
                </Link>
              )}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-gray-200 bg-white py-4 text-center text-xs text-gray-500">
          Conecta ONGs · TCC MBA USP/Esalq · MVP A (sem padrões de projeto)
        </footer>
      </body>
    </html>
  );
}
