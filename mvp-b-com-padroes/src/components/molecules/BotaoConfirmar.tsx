"use client";

import type { ResultadoAcao } from "@/lib/resultado";
import { useNotificacao } from "@/providers/NotificacaoProvider";
import { Botao } from "../atoms";

type Props = {
  acao: () => Promise<ResultadoAcao>;
  pergunta?: string;
  children: React.ReactNode;
} & Omit<React.ComponentProps<typeof Botao>, "formAction" | "onClick">;

/** Botão que executa uma Server Action, pede confirmação (opcional) e mostra o resultado. */
export function BotaoConfirmar({ acao, pergunta, children, ...props }: Props) {
  const { notificar } = useNotificacao();
  return (
    <form
      action={async () => {
        const r = await acao();
        if (r.mensagem) notificar(r.mensagem, r.ok ? "sucesso" : "erro");
      }}
      onSubmit={(e) => {
        if (pergunta && !confirm(pergunta)) e.preventDefault();
      }}
    >
      <Botao type="submit" tamanho="sm" {...props}>
        {children}
      </Botao>
    </form>
  );
}
