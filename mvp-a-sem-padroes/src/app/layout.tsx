import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Monitoramento } from "@/monitoramento/Monitoramento";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Conecta Social - MVP A",
  description: "Plataforma para ONGs e clubes de serviço divulgarem suas necessidades e prestarem contas.",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="flex min-h-full flex-col">
        <Monitoramento />
        <header className="absolute inset-x-0 top-0 z-20">
          <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-[clamp(14px,1.6vw,28px)] gap-y-2 px-4 pt-9 text-[13.5px]">
            <Link href="/" className="mr-2 flex items-center gap-2 text-[15px] font-semibold tracking-tight text-tinta">
              <svg width="18" height="16" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="7" cy="9" r="5.5" />
                <circle cx="13" cy="9" r="5.5" />
              </svg>
              Conecta Social
              <span className="rounded-full border border-borda px-2 py-0.5 text-[11px] font-medium text-apoio">MVP A</span>
            </Link>
            <Link href="/" className="hidden text-[#3a3a3a] transition hover:text-black md:inline">
              Início
            </Link>
            <Link href="/entidades" className="text-[#3a3a3a] transition hover:text-black">
              Encontrar organizações
            </Link>
            <Link href="/novidades" className="hidden text-[#3a3a3a] transition hover:text-black md:inline">
              Novidades
            </Link>
            <Link href="/seguindo" className="hidden text-[#3a3a3a] transition hover:text-black md:inline">
              Seguindo
            </Link>
            <Link href="/#como-funciona" className="hidden text-[#3a3a3a] transition hover:text-black md:inline">
              Como funciona
            </Link>
            <Link href="/#transparencia" className="hidden text-[#3a3a3a] transition hover:text-black md:inline">
              Transparência
            </Link>
            {user && (
              <Link href="/painel" className="text-[#3a3a3a] transition hover:text-black">
                Meu painel
              </Link>
            )}
            {papel === "admin" && (
              <Link href="/admin" className="text-[#3a3a3a] transition hover:text-black">
                Administração
              </Link>
            )}
            {user ? (
              <form action="/sair" method="post">
                <button className="ml-2 rounded-full border border-borda bg-white px-5 py-2.5 font-medium text-tinta transition hover:-translate-y-px">Sair</button>
              </form>
            ) : (
              <Link href="/entrar" className="ml-2 rounded-full bg-tinta px-5 py-2.5 font-medium text-white transition hover:-translate-y-px">
                Entrar
              </Link>
            )}
          </nav>
        </header>
        {papel === "admin" && (
          <nav
            aria-label="Atalhos do administrador"
            className="fixed bottom-4 left-4 z-40 flex items-center gap-3 rounded-full bg-tinta px-4 py-2 text-xs text-white shadow-lg"
          >
            <span className="text-white/60">Admin</span>
            <a href={process.env.NEXT_PUBLIC_URL_MVP_B ?? "https://mvp-b-com-padroes.vercel.app"} className="font-medium hover:underline">
              Ver MVP B ↗
            </a>
            <a href={process.env.NEXT_PUBLIC_URL_PAINEL ?? "https://painel-tcc-ruddy.vercel.app"} className="font-medium hover:underline">
              Painel do TCC ↗
            </a>
          </nav>
        )}
        <main className="w-full flex-1">{children}</main>
        <footer className="border-t border-borda py-8 text-center text-xs text-suave">
          Conecta Social · TCC MBA USP/Esalq · MVP A (sem padrões de projeto)
        </footer>
      </body>
    </html>
  );
}
