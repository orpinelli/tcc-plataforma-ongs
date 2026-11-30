"use client";

import { useState } from "react";
import { Alerta, AreaTexto, Botao, Campo, Selecao } from "@/components/atoms";
import { Cartao, CampoFormulario } from "@/components/molecules";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { criarNecessidade } from "../actions";
import { CHAVES_TIPOS, obterTipo, type TipoNecessidade } from "../tipos";

export function FormNecessidade() {
  const { formRef, aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(criarNecessidade, { limparAoConcluir: true });
  const [tipo, setTipo] = useState<TipoNecessidade>(CHAVES_TIPOS[0]);
  const definicao = obterTipo(tipo);

  return (
    <Cartao className="p-6">
      <form ref={formRef} onSubmit={aoEnviar} className="space-y-4">
        <h2 className="font-semibold text-gray-900">Nova necessidade</h2>
        <CampoFormulario id="tipo" rotulo="Tipo" erros={erros.tipo}>
          <Selecao id="tipo" name="tipo" value={tipo} onChange={(e) => setTipo(e.target.value as TipoNecessidade)}>
            {CHAVES_TIPOS.map((chave) => (
              <option key={chave} value={chave}>
                {obterTipo(chave).rotulo}
              </option>
            ))}
          </Selecao>
        </CampoFormulario>
        <CampoFormulario id="titulo" rotulo="Título" erros={erros.titulo}>
          <Campo id="titulo" name="titulo" />
        </CampoFormulario>
        <CampoFormulario id="descricao" rotulo="Descrição" erros={erros.descricao}>
          <AreaTexto id="descricao" name="descricao" rows={2} />
        </CampoFormulario>
        <CampoFormulario id="meta" rotulo={definicao.rotuloMeta} erros={erros.meta}>
          <Campo id="meta" name="meta" inputMode="decimal" />
        </CampoFormulario>
        {definicao.exigeUnidade && (
          <CampoFormulario id="unidade" rotulo="Unidade" erros={erros.unidade}>
            <Campo id="unidade" name="unidade" placeholder="kg, pacotes, kits" />
          </CampoFormulario>
        )}
        {mensagemErro && <Alerta>{mensagemErro}</Alerta>}
        <Botao type="submit" disabled={pendente} largo>
          {pendente ? "Salvando..." : "Adicionar"}
        </Botao>
      </form>
    </Cartao>
  );
}
