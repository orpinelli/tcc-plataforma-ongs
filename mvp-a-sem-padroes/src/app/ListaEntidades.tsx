"use client";

import Link from "next/link";
import { useState } from "react";

type Entidade = {
  id: string;
  slug: string;
  nome: string;
  causa: string;
  descricao: string;
  cidade: string;
  uf: string;
  necessidadesAbertas: number;
};

export default function ListaEntidades({ entidades }: { entidades: Entidade[] }) {
  const [busca, setBusca] = useState("");
  const [causa, setCausa] = useState("");

  const causas = Array.from(new Set(entidades.map((e) => e.causa))).sort();

  const termo = busca
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
  const filtradas = entidades.filter((e) => {
    if (causa && e.causa !== causa) return false;
    if (!termo) return true;
    const texto = (e.nome + " " + e.cidade + " " + e.descricao)
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
    return texto.includes(termo);
  });

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome, cidade ou descrição"
          aria-label="Buscar entidades"
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        />
        <select
          value={causa}
          onChange={(e) => setCausa(e.target.value)}
          aria-label="Filtrar por causa"
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200 sm:w-56"
        >
          <option value="">Todas as causas</option>
          {causas.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {filtradas.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
          Nenhuma entidade encontrada.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtradas.map((e) => (
            <Link
              key={e.id}
              href={"/" + e.slug}
              className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow"
            >
              <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">{e.causa}</span>
              <h2 className="mt-3 text-lg font-semibold text-gray-900">{e.nome}</h2>
              <p className="mt-1 text-sm text-gray-500">
                {e.cidade}
                {e.uf ? " - " + e.uf : ""}
              </p>
              <p className="mt-3 line-clamp-3 text-sm text-gray-700">{e.descricao}</p>
              <p className="mt-4 text-sm font-medium text-emerald-700">
                {e.necessidadesAbertas === 0
                  ? "Sem necessidades abertas"
                  : e.necessidadesAbertas === 1
                    ? "1 necessidade aberta"
                    : e.necessidadesAbertas + " necessidades abertas"}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
