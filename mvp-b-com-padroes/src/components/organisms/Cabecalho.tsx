import Link from "next/link";
import { Botao, BotaoLink } from "../atoms";
import type { UsuarioAtual } from "@/features/auth/sessao";

const linkClasse = "text-gray-700 hover:text-emerald-700";

export function Cabecalho({ usuario }: { usuario: UsuarioAtual | null }) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-emerald-700">
          Conecta ONGs <span className="ml-1 rounded bg-orange-100 px-1.5 py-0.5 text-xs font-medium text-orange-800">MVP B</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className={linkClasse}>
            Entidades
          </Link>
          {usuario && (
            <Link href="/painel" className={linkClasse}>
              Meu painel
            </Link>
          )}
          {usuario?.papel === "admin" && (
            <Link href="/admin" className={linkClasse}>
              Administração
            </Link>
          )}
          {usuario ? (
            <form action="/sair" method="post">
              <Botao variante="secundario" tamanho="sm">
                Sair
              </Botao>
            </form>
          ) : (
            <BotaoLink href="/entrar" tamanho="sm">
              Entrar
            </BotaoLink>
          )}
        </nav>
      </div>
    </header>
  );
}
