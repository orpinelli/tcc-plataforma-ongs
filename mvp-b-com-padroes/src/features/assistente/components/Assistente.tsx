"use client";

import { Alerta, Botao, Campo } from "@/components/atoms";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { perguntarAoAssistente } from "../actions";
import { RespostaAssistente } from "./RespostaAssistente";

export function Assistente() {
  const { estado, aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(perguntarAoAssistente);
  const erro = erros.pergunta?.[0] ?? mensagemErro;

  return (
    <section className="mb-8 rounded-2xl border border-borda bg-white p-5">
      <h2 className="font-semibold text-tinta">Pergunte ao assistente</h2>
      <p className="mt-1 text-sm text-apoio">Ex.: &quot;Quais projetos o Rotaract Club Araras-União tem?&quot; ou &quot;Quem faz ações contra hepatites em Limeira?&quot;</p>
      <form onSubmit={aoEnviar} className="mt-3 flex flex-col gap-2 sm:flex-row">
        <Campo name="pergunta" maxLength={300} aria-label="Pergunta para o assistente" placeholder="Digite sua pergunta" />
        <Botao type="submit" disabled={pendente}>
          {pendente ? "Pensando..." : "Perguntar"}
        </Botao>
      </form>
      {erro && (
        <div className="mt-3">
          <Alerta>{erro}</Alerta>
        </div>
      )}
      {!pendente && estado.ok && estado.resposta && <RespostaAssistente resposta={estado.resposta} fontes={estado.fontes ?? []} />}
    </section>
  );
}
