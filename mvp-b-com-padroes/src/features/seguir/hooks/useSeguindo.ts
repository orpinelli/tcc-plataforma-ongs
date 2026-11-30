"use client";

import { useSyncExternalStore } from "react";
import { assinar, deixarDeSeguir, lerNoServidor, lerSeguidas, seguir, type OngSeguida } from "../armazenamento";

/** Hook: lista de ONGs seguidas, sincronizada entre componentes e abas. */
export function useSeguindo() {
  const ongs = useSyncExternalStore(assinar, lerSeguidas, lerNoServidor);
  return {
    ongs,
    segue: (slug: string) => ongs.some((o) => o.slug === slug),
    alternar: (ong: OngSeguida) => (ongs.some((o) => o.slug === ong.slug) ? deixarDeSeguir(ong.slug) : seguir(ong)),
    deixarDeSeguir,
  };
}
