import type { UsuarioAtual } from "@/features/auth/sessao";
import { SITES } from "@/lib/sites";

/** Barra flutuante, visível só para o administrador, com os outros sites do TCC. */
export function AtalhosAdmin({ usuario }: { usuario: UsuarioAtual | null }) {
  if (usuario?.papel !== "admin") return null;
  return (
    <nav aria-label="Atalhos do administrador" className="fixed bottom-4 left-4 z-40 flex items-center gap-3 rounded-full bg-tinta px-4 py-2 text-xs text-white shadow-lg">
      <span className="text-white/60">Admin</span>
      {[SITES.mvpA, SITES.painel].map((site) => (
        <a key={site.url} href={site.url} className="font-medium hover:underline">
          {site.rotulo} ↗
        </a>
      ))}
    </nav>
  );
}
