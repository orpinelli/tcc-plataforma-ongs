"use client";

import { useEffect, useState } from "react";

type OngSeguida = { slug: string; nome: string; causa: string; cidade: string; uf: string };

export default function BotaoSeguir({ ong }: { ong: OngSeguida }) {
  const [seguindo, setSeguindo] = useState(false);

  useEffect(() => {
    const lista: OngSeguida[] = JSON.parse(localStorage.getItem("conecta-ongs:seguindo") ?? "[]");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSeguindo(lista.some((o) => o.slug === ong.slug));
  }, [ong.slug]);

  function alternar() {
    let lista: OngSeguida[] = JSON.parse(localStorage.getItem("conecta-ongs:seguindo") ?? "[]");
    if (seguindo) lista = lista.filter((o) => o.slug !== ong.slug);
    else lista.push(ong);
    localStorage.setItem("conecta-ongs:seguindo", JSON.stringify(lista));
    setSeguindo(!seguindo);
  }

  return seguindo ? (
    <button onClick={alternar} aria-pressed="true" className="rounded-full border border-borda bg-white px-5 py-2.5 text-sm font-medium text-tinta transition hover:-translate-y-px">
      Seguindo ✓
    </button>
  ) : (
    <button onClick={alternar} aria-pressed="false" className="rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px">
      Seguir
    </button>
  );
}
