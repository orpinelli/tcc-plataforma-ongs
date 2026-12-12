"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type OngSeguida = { slug: string; nome: string; causa: string; cidade: string; uf: string };

export default function Seguindo() {
  const [ongs, setOngs] = useState<OngSeguida[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOngs(JSON.parse(localStorage.getItem("conecta-ongs:seguindo") ?? "[]"));
  }, []);

  function deixarDeSeguir(slug: string) {
    const lista = ongs.filter((o) => o.slug !== slug);
    localStorage.setItem("conecta-ongs:seguindo", JSON.stringify(lista));
    setOngs(lista);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-20">
      <section className="mb-10">
        <h1 className="text-[clamp(32px,3vw,52px)] font-medium tracking-[-0.03em] text-tinta">Organizações que você segue</h1>
        <p className="mt-2 text-apoio">A lista fica salva apenas neste navegador.</p>
      </section>
      {ongs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-borda bg-white p-8 text-center text-suave">Você ainda não segue nenhuma organização.</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ongs.map((o) => (
            <div key={o.slug} className="rounded-2xl border border-borda bg-white p-6">
              <span className="rounded-full border border-borda px-2.5 py-0.5 text-xs text-apoio">{o.causa}</span>
              <h3 className="mt-4 text-lg font-medium">
                <Link href={"/" + o.slug} className="hover:underline">
                  {o.nome}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-suave">
                {o.cidade}
                {o.uf ? " - " + o.uf : ""}
              </p>
              <button
                onClick={() => deixarDeSeguir(o.slug)}
                className="mt-4 rounded-full border border-borda bg-white px-3.5 py-1.5 text-sm font-medium text-tinta transition hover:-translate-y-px"
              >
                Deixar de seguir
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
