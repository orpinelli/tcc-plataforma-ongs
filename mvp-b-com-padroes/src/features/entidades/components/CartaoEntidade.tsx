import Link from "next/link";
import { Avatar, Selo } from "@/components/atoms";
import { formatarLocal, pluralizar } from "@/lib/formatadores";
import { formatarDistancia } from "@/lib/geo";
import type { EntidadeResumo } from "../modelo";

export function CartaoEntidade({ entidade, distanciaKm = null }: { entidade: EntidadeResumo; distanciaKm?: number | null }) {
  const { slug, nome, causa, cidade, uf, descricao, necessidadesAbertas, logoUrl } = entidade;
  return (
    <Link href={`/${slug}`} className="rounded-2xl border border-borda bg-white p-5 transition hover:border-tinta">
      <div className="flex items-start justify-between gap-3">
        <Avatar imagem={logoUrl} nome={nome} />
        <Selo>{causa}</Selo>
      </div>
      <h2 className="mt-3 text-lg font-semibold text-tinta">{nome}</h2>
      <p className="mt-1 text-sm text-suave">
        {formatarLocal(cidade, uf)}
        {distanciaKm !== null && ` · ${formatarDistancia(distanciaKm)}`}
      </p>
      <p className="mt-3 line-clamp-3 text-sm text-tinta/80">{descricao}</p>
      <p className="mt-4 text-sm font-medium text-tinta">
        {necessidadesAbertas === 0 ? "Sem necessidades abertas" : pluralizar(necessidadesAbertas, "necessidade aberta", "necessidades abertas")}
      </p>
    </Link>
  );
}
