"use client";

import { useState } from "react";
import type { Foto } from "../modelo";

/** Grade pública com ampliação da foto ao clicar. */
export function Galeria({ fotos }: { fotos: Foto[] }) {
  const [aberta, setAberta] = useState<Foto | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {fotos.map((f) => (
          <button key={f.id} onClick={() => setAberta(f)} className="group overflow-hidden rounded-2xl border border-borda bg-white" aria-label={`Ampliar foto: ${f.legenda || "sem legenda"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.url} alt={f.legenda} loading="lazy" className="aspect-[4/3] w-full object-cover transition group-hover:scale-[1.02]" />
          </button>
        ))}
      </div>
      {aberta && <FotoAmpliada foto={aberta} aoFechar={() => setAberta(null)} />}
    </>
  );
}

function FotoAmpliada({ foto, aoFechar }: { foto: Foto; aoFechar: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={aoFechar}>
      <figure role="dialog" aria-modal="true" aria-label="Foto ampliada" className="max-w-4xl" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={foto.url} alt={foto.legenda} className="max-h-[80vh] w-auto rounded-2xl" />
        <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-white">
          <span>{foto.legenda}</span>
          <button onClick={aoFechar} className="rounded-full border border-white/40 px-3.5 py-1.5">
            Fechar
          </button>
        </figcaption>
      </figure>
    </div>
  );
}
