import Link from "next/link";
import { formatarDataDeRegistro } from "@/lib/formatadores";
import type { Novidade } from "../modelo";

export function CartaoNovidade({ novidade, acao }: { novidade: Novidade; acao?: React.ReactNode }) {
  return (
    <article className="rounded-2xl border border-borda bg-white p-5">
      <p className="text-xs text-suave">
        {formatarDataDeRegistro(novidade.criadoEm)}
        {novidade.entidade && (
          <>
            {" · "}
            <Link href={`/${novidade.entidade.slug}`} className="font-medium text-tinta hover:underline">
              {novidade.entidade.nome}
            </Link>
          </>
        )}
      </p>
      <h3 className="mt-2 font-semibold text-tinta">{novidade.titulo}</h3>
      <p className="mt-2 whitespace-pre-line text-sm text-apoio">{novidade.texto}</p>
      {acao && <div className="mt-4">{acao}</div>}
    </article>
  );
}
