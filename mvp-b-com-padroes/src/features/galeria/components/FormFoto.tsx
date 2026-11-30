"use client";

import { Alerta, Botao, Campo } from "@/components/atoms";
import { Cartao, CampoFormulario } from "@/components/molecules";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { enviarFoto } from "../actions";
import { TIPOS_IMAGEM } from "../modelo";

export function FormFoto() {
  const { formRef, aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(enviarFoto, { limparAoConcluir: true });
  return (
    <Cartao className="p-6">
      <form ref={formRef} onSubmit={aoEnviar} className="space-y-4">
        <h2 className="font-semibold text-tinta">Nova foto</h2>
        <CampoFormulario id="arquivo" rotulo="Imagem (JPG, PNG ou WebP, até 3 MB)" erros={erros.arquivo}>
          <Campo id="arquivo" name="arquivo" type="file" accept={Object.keys(TIPOS_IMAGEM).join(",")} />
        </CampoFormulario>
        <CampoFormulario id="legenda" rotulo="Legenda" erros={erros.legenda}>
          <Campo id="legenda" name="legenda" />
        </CampoFormulario>
        {mensagemErro && <Alerta>{mensagemErro}</Alerta>}
        <Botao type="submit" disabled={pendente} largo>
          {pendente ? "Enviando..." : "Enviar foto"}
        </Botao>
      </form>
    </Cartao>
  );
}
