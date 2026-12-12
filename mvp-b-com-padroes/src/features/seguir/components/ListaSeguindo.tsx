"use client";

import Link from "next/link";
import { Botao } from "@/components/atoms";
import { EstadoVazio } from "@/components/molecules";
import { formatarLocal } from "@/lib/formatadores";
import { useSeguindo } from "../hooks/useSeguindo";

export function ListaSeguindo() {
  const { ongs, deixarDeSeguir } = useSeguindo();
  if (ongs.length === 0) return <EstadoVazio mensagem="Você ainda não segue nenhuma organização." />;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ongs.map((o) => (
        <div key={o.slug} className="rounded-2xl border border-borda bg-white p-6">
          <span className="rounded-full border border-borda px-2.5 py-0.5 text-xs text-apoio">{o.causa}</span>
          <h3 className="mt-4 text-lg font-medium">
            <Link href={`/${o.slug}`} className="hover:underline">
              {o.nome}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-suave">{formatarLocal(o.cidade, o.uf)}</p>
          <Botao variante="secundario" tamanho="sm" className="mt-4" onClick={() => deixarDeSeguir(o.slug)}>
            Deixar de seguir
          </Botao>
        </div>
      ))}
    </div>
  );
}
