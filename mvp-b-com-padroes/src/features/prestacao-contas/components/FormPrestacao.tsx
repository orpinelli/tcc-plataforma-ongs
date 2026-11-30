"use client";

import { Alerta, Botao, Campo, Selecao } from "@/components/atoms";
import { Cartao, CampoFormulario } from "@/components/molecules";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { criarPrestacao } from "../actions";
import { CATEGORIAS } from "../modelo";

export function FormPrestacao() {
  const { formRef, aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(criarPrestacao, { limparAoConcluir: true });

  return (
    <Cartao className="p-6">
      <form ref={formRef} onSubmit={aoEnviar} className="space-y-4">
        <h2 className="font-semibold text-gray-900">Novo gasto</h2>
        <CampoFormulario id="data" rotulo="Data" erros={erros.data}>
          <Campo id="data" name="data" type="date" defaultValue={new Date().toISOString().slice(0, 10)} />
        </CampoFormulario>
        <CampoFormulario id="descricao" rotulo="Descrição" erros={erros.descricao}>
          <Campo id="descricao" name="descricao" />
        </CampoFormulario>
        <CampoFormulario id="categoria" rotulo="Categoria" erros={erros.categoria}>
          <Selecao id="categoria" name="categoria">
            {CATEGORIAS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Selecao>
        </CampoFormulario>
        <CampoFormulario id="valor" rotulo="Valor (R$)" erros={erros.valor}>
          <Campo id="valor" name="valor" inputMode="decimal" />
        </CampoFormulario>
        {mensagemErro && <Alerta>{mensagemErro}</Alerta>}
        <Botao type="submit" disabled={pendente} largo>
          {pendente ? "Salvando..." : "Registrar"}
        </Botao>
      </form>
    </Cartao>
  );
}
