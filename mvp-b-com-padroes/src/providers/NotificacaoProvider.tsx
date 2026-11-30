"use client";

import { createContext, useCallback, useContext, useState } from "react";

type Tipo = "sucesso" | "erro";
type Notificacao = { id: number; mensagem: string; tipo: Tipo };
type ContextoNotificacao = { notificar: (mensagem: string, tipo?: Tipo) => void };

const Contexto = createContext<ContextoNotificacao | null>(null);

/** Provider (Context API): qualquer componente pode exibir avisos sem repassar props. */
export function NotificacaoProvider({ children }: { children: React.ReactNode }) {
  const [avisos, setAvisos] = useState<Notificacao[]>([]);

  const notificar = useCallback((mensagem: string, tipo: Tipo = "sucesso") => {
    const id = Date.now() + Math.random();
    setAvisos((atual) => [...atual, { id, mensagem, tipo }]);
    setTimeout(() => setAvisos((atual) => atual.filter((a) => a.id !== id)), 4000);
  }, []);

  return (
    <Contexto value={{ notificar }}>
      {children}
      <div className="fixed right-4 bottom-4 z-50 space-y-2" aria-live="polite">
        {avisos.map((a) => (
          <div
            key={a.id}
            className={`rounded-md px-4 py-2 text-sm text-white shadow-lg ${a.tipo === "sucesso" ? "bg-emerald-600" : "bg-red-600"}`}
          >
            {a.mensagem}
          </div>
        ))}
      </div>
    </Contexto>
  );
}

export function useNotificacao() {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error("useNotificacao deve ser usado dentro de NotificacaoProvider");
  return contexto;
}
