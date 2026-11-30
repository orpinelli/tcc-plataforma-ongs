"use client";

import { Alerta, AreaTexto, Botao, Campo } from "@/components/atoms";
import { Cartao, CampoFormulario } from "@/components/molecules";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { criarCampanha } from "../actions";

export function FormCampanha() {
  const { formRef, aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(criarCampanha, { limparAoConcluir: true });

  return (
    <Cartao className="p-6">
      <form ref={formRef} onSubmit={aoEnviar} className="space-y-4">
        <h2 className="font-semibold text-tinta">Nova campanha</h2>
        <CampoFormulario id="titulo" erros={erros.titulo} rotulo="Título">
          <Campo id="titulo" name="titulo" />
        </CampoFormulario>
        <CampoFormulario id="descricao" erros={erros.descricao} rotulo="Descrição">
          <AreaTexto id="descricao" name="descricao" rows={3} />
        </CampoFormulario>
        <CampoFormulario id="meta" erros={erros.meta} rotulo="Meta (R$)">
          <Campo id="meta" name="meta" inputMode="decimal" />
        </CampoFormulario>
        <CampoFormulario id="terminaEm" erros={erros.terminaEm} rotulo="Termina em">
          <Campo id="terminaEm" name="terminaEm" type="date" />
        </CampoFormulario>
        {mensagemErro && <Alerta>{mensagemErro}</Alerta>}
        <Botao type="submit" disabled={pendente} largo>
          {pendente ? "Salvando..." : "Criar campanha"}
        </Botao>
      </form>
    </Cartao>
  );
}
