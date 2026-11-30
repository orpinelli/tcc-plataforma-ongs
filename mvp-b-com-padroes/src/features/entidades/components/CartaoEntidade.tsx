import Link from "next/link";
import { Selo } from "@/components/atoms";
import { formatarLocal, pluralizar } from "@/lib/formatadores";
import type { EntidadeResumo } from "../modelo";

export function CartaoEntidade({ entidade }: { entidade: EntidadeResumo }) {
  const { slug, nome, causa, cidade, uf, descricao, necessidadesAbertas } = entidade;
  return (
    <Link href={`/${slug}`} className="rounded-2xl border border-borda bg-white p-5 transition hover:border-tinta">
      <Selo>{causa}</Selo>
      <h2 className="mt-3 text-lg font-semibold text-tinta">{nome}</h2>
      <p className="mt-1 text-sm text-suave">{formatarLocal(cidade, uf)}</p>
      <p className="mt-3 line-clamp-3 text-sm text-tinta/80">{descricao}</p>
      <p className="mt-4 text-sm font-medium text-tinta">
        {necessidadesAbertas === 0 ? "Sem necessidades abertas" : pluralizar(necessidadesAbertas, "necessidade aberta", "necessidades abertas")}
      </p>
    </Link>
  );
}
