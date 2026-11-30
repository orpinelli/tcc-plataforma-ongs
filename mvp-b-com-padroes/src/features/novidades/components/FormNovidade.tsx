"use client";

import { Alerta, AreaTexto, Botao, Campo } from "@/components/atoms";
import { Cartao, CampoFormulario } from "@/components/molecules";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { publicarNovidade } from "../actions";

export function FormNovidade() {
  const { formRef, aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(publicarNovidade, { limparAoConcluir: true });
  return (
    <Cartao className="p-6">
      <form ref={formRef} onSubmit={aoEnviar} className="space-y-4">
        <h2 className="font-semibold text-tinta">Nova publicação</h2>
        <CampoFormulario id="titulo" rotulo="Título" erros={erros.titulo}>
          <Campo id="titulo" name="titulo" />
        </CampoFormulario>
        <CampoFormulario id="texto" rotulo="Texto" erros={erros.texto}>
          <AreaTexto id="texto" name="texto" rows={5} />
        </CampoFormulario>
        {mensagemErro && <Alerta>{mensagemErro}</Alerta>}
        <Botao type="submit" disabled={pendente} largo>
          {pendente ? "Publicando..." : "Publicar"}
        </Botao>
      </form>
    </Cartao>
  );
}
