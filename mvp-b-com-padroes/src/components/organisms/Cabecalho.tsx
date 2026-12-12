import Link from "next/link";
import { Botao, BotaoLink } from "../atoms";
import type { UsuarioAtual } from "@/features/auth/sessao";

const linkClasse = "text-[#3a3a3a] transition hover:text-black";

/** Links do menu: um único lugar para incluir ou remover itens. */
const LINKS = [
  { href: "/", rotulo: "Início", somenteDesktop: true },
  { href: "/entidades", rotulo: "Encontrar organizações" },
  { href: "/novidades", rotulo: "Novidades", somenteDesktop: true },
  { href: "/seguindo", rotulo: "Seguindo", somenteDesktop: true },
  { href: "/#como-funciona", rotulo: "Como funciona", somenteDesktop: true },
  { href: "/#transparencia", rotulo: "Transparência", somenteDesktop: true },
];

function Marca() {
  return (
    <Link href="/" className="mr-2 flex items-center gap-2 text-[15px] font-semibold tracking-tight text-tinta">
      <svg width="18" height="16" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <circle cx="7" cy="9" r="5.5" />
        <circle cx="13" cy="9" r="5.5" />
      </svg>
      Conecta Social
      <span className="rounded-full border border-borda px-2 py-0.5 text-[11px] font-medium text-apoio">MVP B</span>
    </Link>
  );
}

export function Cabecalho({ usuario }: { usuario: UsuarioAtual | null }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-[clamp(14px,1.6vw,28px)] gap-y-2 px-4 pt-9 text-[13.5px]">
        <Marca />
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={`${linkClasse} ${l.somenteDesktop ? "hidden md:inline" : ""}`}>
            {l.rotulo}
          </Link>
        ))}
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
            <Botao variante="secundario" className="ml-2">
              Sair
            </Botao>
          </form>
        ) : (
          <BotaoLink href="/entrar" className="ml-2">
            Entrar
          </BotaoLink>
        )}
      </nav>
    </header>
  );
}
