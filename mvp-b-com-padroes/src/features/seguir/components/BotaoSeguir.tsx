"use client";

import { Botao } from "@/components/atoms";
import type { OngSeguida } from "../armazenamento";
import { useSeguindo } from "../hooks/useSeguindo";

export function BotaoSeguir({ ong }: { ong: OngSeguida }) {
  const { segue, alternar } = useSeguindo();
  const seguindo = segue(ong.slug);
  return (
    <Botao variante={seguindo ? "secundario" : "primario"} aria-pressed={seguindo} onClick={() => alternar(ong)}>
      {seguindo ? "Seguindo ✓" : "Seguir"}
    </Botao>
  );
}
