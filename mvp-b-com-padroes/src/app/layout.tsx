import type { Metadata } from "next";
import "./globals.css";
import { Monitoramento } from "@/monitoramento/Monitoramento";
import { AtalhosAdmin, Cabecalho, Rodape } from "@/components/organisms";
import { obterUsuarioAtual } from "@/features/auth/sessao";
import { NotificacaoProvider } from "@/providers/NotificacaoProvider";

export const metadata: Metadata = {
  title: "Conecta Social - MVP B",
  description: "Plataforma para ONGs e clubes de serviço divulgarem suas necessidades e prestarem contas.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const usuario = await obterUsuarioAtual();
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
        <NotificacaoProvider>
          <Cabecalho usuario={usuario} />
          <AtalhosAdmin usuario={usuario} />
          <main className="w-full flex-1">{children}</main>
          <Rodape />
        </NotificacaoProvider>
      </body>
    </html>
  );
}
