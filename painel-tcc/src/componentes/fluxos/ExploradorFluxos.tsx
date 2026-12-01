"use client";

import { useEffect, useState } from "react";
import { CORES } from "@/lib/dados";
import { FLUXOS, TIPOS } from "@/lib/fluxos";
import { DiagramaFluxo } from "./DiagramaFluxo";

export function ExploradorFluxos() {
  const [id, setId] = useState(FLUXOS[0].id);
  const [tocando, setTocando] = useState(true);
  const fluxo = FLUXOS.find((f) => f.id === id)!;

  // Quem prefere menos movimento começa com a animação pausada.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTocando(false);
  }, []);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {FLUXOS.map((f) => (
          <button
            key={f.id}
            onClick={() => setId(f.id)}
            aria-pressed={f.id === id}
            className="rounded-full border px-3 py-1.5 text-sm"
            style={f.id === id ? { background: "#191919", color: "#fff", borderColor: "#191919" } : { borderColor: "var(--border)", background: "var(--surface-1)" }}
          >
            {f.titulo}
          </button>
        ))}
        <button onClick={() => setTocando(!tocando)} className="ml-auto rounded-full border px-3 py-1.5 text-sm" style={{ borderColor: "var(--border)", background: "var(--surface-1)" }}>
          {tocando ? "⏸ Pausar" : "▶ Reproduzir"}
        </button>
      </div>
      <p className="mb-3 text-sm" style={{ color: "var(--text-secondary)" }}>
        {fluxo.resumo} No A, {fluxo.A.nos.length} peças e {fluxo.A.passos.length} passos; no B, {fluxo.B.nos.length} peças e {fluxo.B.passos.length} passos.
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        <DiagramaFluxo key={`A-${id}`} fluxo={fluxo.A} cor={CORES.A} rotulo="MVP A" tocando={tocando} />
        <DiagramaFluxo key={`B-${id}`} fluxo={fluxo.B} cor={CORES.B} rotulo="MVP B" tocando={tocando} />
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-xs">
        {Object.values(TIPOS).map((t) => (
          <span key={t.nome} className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: t.cor }} />
            {t.nome}
          </span>
        ))}
      </div>
    </div>
  );
}
