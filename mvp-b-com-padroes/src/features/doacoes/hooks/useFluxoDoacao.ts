"use client";

import { useState } from "react";
import { registrarEtapaDoacao } from "../actions";
import { VALOR_PADRAO, type EtapaFluxo, type EtapaFunil, type Metodo } from "../modelo";

/** Máquina de estados do fluxo: escolha → pagamento (Pix ou cartão) → concluída. */
export function useFluxoDoacao(necessidadeId: string) {
  const [aberto, setAberto] = useState(false);
  const [etapa, setEtapa] = useState<EtapaFluxo>("escolha");
  const [valor, setValor] = useState(VALOR_PADRAO);
  const [metodo, setMetodo] = useState<Metodo | "">("");

  const registrar = (etapaFunil: EtapaFunil, m: Metodo | "") => void registrarEtapaDoacao({ necessidadeId, etapa: etapaFunil, metodo: m, valor });

  return {
    aberto,
    etapa,
    valor,
    metodo,
    setValor,
    abrir() {
      setAberto(true);
      setEtapa("escolha");
      setMetodo("");
      registrar("inicio", "");
    },
    escolherMetodo(m: Metodo) {
      setMetodo(m);
      setEtapa(m);
      registrar("metodo", m);
    },
    voltar: () => setEtapa("escolha"),
    concluir() {
      setEtapa("concluida");
      registrar("concluida", metodo);
    },
    fechar: () => setAberto(false),
  };
}
