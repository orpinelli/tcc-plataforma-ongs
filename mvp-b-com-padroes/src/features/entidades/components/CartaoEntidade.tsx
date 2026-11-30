import Link from "next/link";
import { Selo } from "@/components/atoms";
import { formatarLocal, pluralizar } from "@/lib/formatadores";
import type { EntidadeResumo } from "../modelo";

export function CartaoEntidade({ entidade }: { entidade: EntidadeResumo }) {
  const { slug, nome, causa, cidade, uf, descricao, necessidadesAbertas } = entidade;
  return (
    <Link href={`/${slug}`} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow">
      <Selo>{causa}</Selo>
      <h2 className="mt-3 text-lg font-semibold text-gray-900">{nome}</h2>
      <p className="mt-1 text-sm text-gray-500">{formatarLocal(cidade, uf)}</p>
      <p className="mt-3 line-clamp-3 text-sm text-gray-700">{descricao}</p>
      <p className="mt-4 text-sm font-medium text-emerald-700">
        {necessidadesAbertas === 0 ? "Sem necessidades abertas" : pluralizar(necessidadesAbertas, "necessidade aberta", "necessidades abertas")}
      </p>
    </Link>
  );
}
