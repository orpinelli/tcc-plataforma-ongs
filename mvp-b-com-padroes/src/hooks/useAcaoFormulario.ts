"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { RESULTADO_INICIAL, type ResultadoAcao } from "@/lib/resultado";
import { useNotificacao } from "@/providers/NotificacaoProvider";

type Acao<T> = (estado: Awaited<T>, formData: FormData) => Promise<T>;

/**
 * Hook customizado que concentra a lógica comum de todos os formulários:
 * envio para a Server Action, estado de carregamento, erros por campo,
 * aviso de sucesso e limpeza do formulário.
 */
export function useAcaoFormulario<T extends ResultadoAcao>(acao: Acao<T>, { limparAoConcluir = false } = {}) {
  const [estado, executar, pendente] = useActionState(acao, RESULTADO_INICIAL as Awaited<T>);
  const formRef = useRef<HTMLFormElement>(null);
  const { notificar } = useNotificacao();

  useEffect(() => {
    if (estado.ok && estado.mensagem) {
      notificar(estado.mensagem);
      if (limparAoConcluir) formRef.current?.reset();
    }
  }, [estado, notificar, limparAoConcluir]);

  function aoEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    startTransition(() => executar(dados));
  }

  return {
    estado,
    formRef,
    aoEnviar,
    pendente,
    erros: estado.erros ?? {},
    mensagemErro: !estado.ok ? estado.mensagem : undefined,
  };
}
