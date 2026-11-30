"use client";

import { Botao, Campo, Selo } from "@/components/atoms";
import { BotaoConfirmar, Cartao } from "@/components/molecules";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { alternarStatusNecessidade, atualizarArrecadado, excluirNecessidade } from "../actions";
import type { Necessidade } from "../modelo";
import { descreverProgresso } from "../tipos";
import { SeloTipoNecessidade } from "./SeloTipoNecessidade";

export function ItemGestaoNecessidade({ necessidade: n }: { necessidade: Necessidade }) {
  const { formRef, aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(atualizarArrecadado.bind(null, { id: n.id, meta: n.meta }), {
    limparAoConcluir: true,
  });

  return (
    <Cartao>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-900">{n.titulo}</h3>
          <SeloTipoNecessidade tipo={n.tipo} />
          {n.status === "concluida" && <Selo>Concluída</Selo>}
        </div>
        <div className="flex gap-2">
          <BotaoConfirmar acao={() => alternarStatusNecessidade(n)} variante="secundario">
            {n.status === "aberta" ? "Concluir" : "Reabrir"}
          </BotaoConfirmar>
          <BotaoConfirmar acao={() => excluirNecessidade(n.id)} pergunta={`Excluir a necessidade "${n.titulo}"?`} variante="perigo">
            Excluir
          </BotaoConfirmar>
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-700">{descreverProgresso(n)}</p>
      <form ref={formRef} onSubmit={aoEnviar} className="mt-3 flex gap-2">
        <div className="w-48">
          <Campo name="arrecadado" inputMode="decimal" aria-label={`Novo valor arrecadado de ${n.titulo}`} placeholder="Novo total arrecadado" compacto />
        </div>
        <Botao type="submit" tamanho="sm" disabled={pendente}>
          Atualizar
        </Botao>
      </form>
      {(erros.arrecadado?.[0] ?? mensagemErro) && <p className="mt-1 text-xs text-red-600">{erros.arrecadado?.[0] ?? mensagemErro}</p>}
    </Cartao>
  );
}
