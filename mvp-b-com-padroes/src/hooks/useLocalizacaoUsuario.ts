"use client";

import { useState } from "react";
import type { Coordenadas } from "@/lib/geo";

const ERRO = "Não foi possível obter sua localização. Escolha o estado e a cidade.";

/** Hook: pede a localização ao navegador e permite desligá-la. */
export function useLocalizacaoUsuario() {
  const [posicao, setPosicao] = useState<Coordenadas | null>(null);
  const [erro, setErro] = useState("");

  function alternar() {
    setErro("");
    if (posicao) return setPosicao(null);
    if (!navigator.geolocation) return setErro(ERRO);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setPosicao({ latitude: coords.latitude, longitude: coords.longitude }),
      () => setErro(ERRO),
      { timeout: 10_000 },
    );
  }

  return { posicao, erro, alternar };
}
