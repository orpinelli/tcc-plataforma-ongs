"use client";

import { useMemo, useState } from "react";
import { normalizarTexto } from "@/lib/texto";
import type { EntidadeResumo } from "../modelo";

/** Hook customizado: concentra a regra de busca e filtro da listagem pública. */
export function useFiltroEntidades(entidades: EntidadeResumo[]) {
  const [busca, setBusca] = useState("");
  const [causa, setCausa] = useState("");

  const causas = useMemo(() => [...new Set(entidades.map((e) => e.causa))].sort(), [entidades]);

  const filtradas = useMemo(() => {
    const termo = normalizarTexto(busca);
    return entidades.filter(
      (e) => (!causa || e.causa === causa) && (!termo || normalizarTexto(`${e.nome} ${e.cidade} ${e.descricao}`).includes(termo)),
    );
  }, [entidades, busca, causa]);

  return { busca, setBusca, causa, setCausa, causas, filtradas };
}
