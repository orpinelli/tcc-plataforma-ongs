import Link from "next/link";
import { Avatar } from "@/components/atoms";
import { formatarLocal } from "@/lib/formatadores";
import type { EstatisticasPublicas } from "../modelo";
import { tituloSecao } from "./estilos";

export function Destaques({ destaques, causas }: Pick<EstatisticasPublicas, "destaques" | "causas">) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className={tituloSecao}>Organizações em destaque</h2>
        <Link href="/entidades" className="text-sm text-apoio underline-offset-4 hover:text-black hover:underline">
          Ver todas
        </Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {destaques.map((e) => (
          <Link key={e.id} href={`/${e.slug}`} className="rounded-2xl border border-borda bg-white p-6 transition hover:border-tinta">
            <div className="flex items-start justify-between gap-3">
              <Avatar imagem={e.logoUrl} nome={e.nome} />
              <span className="rounded-full border border-borda px-2.5 py-0.5 text-xs text-apoio">{e.causa}</span>
            </div>
            <h3 className="mt-4 text-lg font-medium">{e.nome}</h3>
            <p className="mt-1 text-sm text-suave">{formatarLocal(e.cidade, e.uf)}</p>
            <p className="mt-3 line-clamp-2 text-sm text-apoio">{e.descricao}</p>
          </Link>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {causas.map(({ causa, quantidade }) => (
          <span key={causa} className="rounded-full border border-borda bg-white px-4 py-2 text-sm text-apoio">
            {causa} · {quantidade}
          </span>
        ))}
      </div>
    </section>
  );
}
