"use client";

import { Botao } from "@/components/atoms";
import { Modal } from "@/components/molecules";
import { useFluxoDoacao } from "../hooks/useFluxoDoacao";
import { EtapaCartao } from "./EtapaCartao";
import { EtapaConcluida } from "./EtapaConcluida";
import { EtapaEscolha } from "./EtapaEscolha";
import { EtapaPix } from "./EtapaPix";

/** Container do fluxo: o hook guarda o estado; cada etapa é um componente de apresentação. */
export function BotaoDoar({ necessidadeId, titulo }: { necessidadeId: string; titulo: string }) {
  const fluxo = useFluxoDoacao(necessidadeId);
  const pagamento = { valor: fluxo.valor, aoVoltar: fluxo.voltar, aoConcluir: fluxo.concluir };

  return (
    <>
      <Botao onClick={fluxo.abrir}>Doar</Botao>
      {fluxo.aberto && (
        <Modal titulo={`Doar para ${titulo}`} subtitulo="Simulação: nenhum valor é cobrado." aoFechar={fluxo.fechar}>
          {fluxo.etapa === "escolha" && <EtapaEscolha valor={fluxo.valor} aoEscolherValor={fluxo.setValor} aoEscolherMetodo={fluxo.escolherMetodo} />}
          {fluxo.etapa === "pix" && <EtapaPix {...pagamento} />}
          {fluxo.etapa === "cartao" && <EtapaCartao {...pagamento} />}
          {fluxo.etapa === "concluida" && fluxo.metodo && <EtapaConcluida valor={fluxo.valor} metodo={fluxo.metodo} aoFechar={fluxo.fechar} />}
        </Modal>
      )}
    </>
  );
}
