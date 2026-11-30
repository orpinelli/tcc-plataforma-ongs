"use client";

import { useMemo, useState } from "react";
import { distanciaKm, type Coordenadas } from "@/lib/geo";
import { normalizarTexto } from "@/lib/texto";
import type { EntidadeResumo } from "../modelo";

export type EntidadeComDistancia = EntidadeResumo & { distanciaKm: number | null };

const contarPor = (lista: EntidadeResumo[], chave: (e: EntidadeResumo) => string) => {
  const mapa = new Map<string, number>();
  for (const e of lista) if (chave(e)) mapa.set(chave(e), (mapa.get(chave(e)) ?? 0) + 1);
  return mapa;
};

/** Hook customizado: concentra as regras de busca, filtro (causa, estado, cidade) e ordenação por distância. */
export function useFiltroEntidades(entidades: EntidadeResumo[], origem: Coordenadas | null = null) {
  const [busca, setBusca] = useState("");
  const [causa, setCausa] = useState("");
  const [uf, setUfBruta] = useState("");
  const [cidade, setCidade] = useState("");

  const causas = useMemo(() => [...new Set(entidades.map((e) => e.causa))].sort(), [entidades]);
  const estados = useMemo(() => [...contarPor(entidades, (e) => e.uf)].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])), [entidades]);
  const ufs = useMemo(() => estados.map(([u]) => u).sort(), [estados]);
  const cidades = useMemo(() => [...new Set(entidades.filter((e) => e.uf === uf).map((e) => e.cidade))].sort(), [entidades, uf]);

  const filtradas = useMemo(() => {
    const termo = normalizarTexto(busca);
    const lista: EntidadeComDistancia[] = entidades
      .filter(
        (e) =>
          (!causa || e.causa === causa) &&
          (!uf || e.uf === uf) &&
          (!cidade || e.cidade === cidade) &&
          (!termo || normalizarTexto(`${e.nome} ${e.cidade} ${e.descricao}`).includes(termo)),
      )
      .map((e) => ({ ...e, distanciaKm: origem && e.latitude !== null && e.longitude !== null ? distanciaKm(origem, e as Coordenadas) : null }));
    return origem ? lista.sort((a, b) => (a.distanciaKm ?? Infinity) - (b.distanciaKm ?? Infinity)) : lista;
  }, [entidades, busca, causa, uf, cidade, origem]);

  /** Trocar de estado limpa a cidade escolhida. */
  const setUf = (valor: string) => {
    setUfBruta(valor);
    setCidade("");
  };

  return { busca, setBusca, causa, setCausa, causas, uf, setUf, ufs, estados, cidade, setCidade, cidades, filtradas };
}
