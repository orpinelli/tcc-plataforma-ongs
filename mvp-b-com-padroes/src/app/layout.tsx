import type { Metadata } from "next";
import "./globals.css";
import { Monitoramento } from "@/monitoramento/Monitoramento";
import { Cabecalho, Rodape } from "@/components/organisms";
import { obterUsuarioAtual } from "@/features/auth/sessao";
import { NotificacaoProvider } from "@/providers/NotificacaoProvider";

export const metadata: Metadata = {
  title: "Conecta ONGs - MVP B",
  description: "Plataforma para ONGs divulgarem suas necessidades e prestarem contas.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const usuario = await obterUsuarioAtual();
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Monitoramento />
        <NotificacaoProvider>
          <Cabecalho usuario={usuario} />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
          <Rodape />
        </NotificacaoProvider>
      </body>
    </html>
  );
}
