"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function BotaoDoar({ necessidadeId, titulo }: { necessidadeId: string; titulo: string }) {
  const [aberto, setAberto] = useState(false);
  const [etapa, setEtapa] = useState("escolha");
  const [valor, setValor] = useState(50);
  const [metodo, setMetodo] = useState("");

  function registrar(etapaFunil: string, metodoFunil: string) {
    const supabase = createClient();
    supabase
      .from("doacoes_simuladas")
      .insert({ mvp: "A", necessidade_id: necessidadeId, etapa: etapaFunil, metodo: metodoFunil, valor: valor })
      .then(() => {});
  }

  function abrir() {
    setAberto(true);
    setEtapa("escolha");
    setMetodo("");
    registrar("inicio", "");
  }

  function escolherMetodo(m: string) {
    setMetodo(m);
    setEtapa(m);
    registrar("metodo", m);
  }

  function concluir() {
    setEtapa("concluida");
    registrar("concluida", metodo);
  }

  return (
    <>
      <button onClick={abrir} className="rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px">
        Doar
      </button>
      {aberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4" onClick={() => setAberto(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={"Doar para " + titulo}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-medium tracking-tight text-tinta">Doar para {titulo}</h2>
                <p className="mt-1 text-xs text-suave">Simulação: nenhum valor é cobrado.</p>
              </div>
              <button onClick={() => setAberto(false)} aria-label="Fechar" className="rounded-full px-2 text-xl leading-none text-apoio hover:text-black">
                ×
              </button>
            </div>

            {etapa === "escolha" && (
              <div className="mt-6">
                <p className="text-sm font-medium text-tinta">Quanto você quer doar?</p>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {[20, 50, 100, 200].map((v) => (
                    <button
                      key={v}
                      onClick={() => setValor(v)}
                      aria-pressed={valor === v}
                      className={
                        valor === v
                          ? "rounded-full border border-tinta bg-tinta py-2 text-sm font-medium text-white"
                          : "rounded-full border border-borda bg-white py-2 text-sm font-medium text-tinta hover:border-tinta"
                      }
                    >
                      R$ {v}
                    </button>
                  ))}
                </div>
                <p className="mt-6 text-sm font-medium text-tinta">Como você quer pagar?</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button onClick={() => escolherMetodo("pix")} className="rounded-2xl border border-borda p-4 text-left hover:border-tinta">
                    <span className="block font-medium text-tinta">Pix</span>
                    <span className="mt-1 block text-xs text-apoio">Pagamento instantâneo</span>
                  </button>
                  <button onClick={() => escolherMetodo("cartao")} className="rounded-2xl border border-borda p-4 text-left hover:border-tinta">
                    <span className="block font-medium text-tinta">Cartão de crédito</span>
                    <span className="mt-1 block text-xs text-apoio">Visa, Master e Elo</span>
                  </button>
                </div>
              </div>
            )}

            {etapa === "pix" && (
              <div className="mt-6">
                <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-2xl border-2 border-dashed border-borda p-4 text-center text-xs text-suave">
                  QR Code indisponível na simulação
                </div>
                <p className="mt-4 text-center text-sm text-apoio">
                  Nenhum código Pix é gerado. Clique abaixo para simular o pagamento de{" "}
                  {valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}.
                </p>
                <div className="mt-6 flex justify-between gap-2">
                  <button onClick={() => setEtapa("escolha")} className="rounded-full border border-borda bg-white px-5 py-2.5 text-sm font-medium text-tinta transition hover:-translate-y-px">
                    Voltar
                  </button>
                  <button onClick={concluir} className="rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px">
                    Simular pagamento
                  </button>
                </div>
              </div>
            )}

            {etapa === "cartao" && (
              <div className="mt-6">
                <div className="space-y-3">
                  <div>
                    <label htmlFor="cartao-numero" className="mb-1 block text-sm font-medium text-tinta/80">
                      Número do cartão
                    </label>
                    <input id="cartao-numero" disabled placeholder="•••• •••• •••• ••••" className="w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:bg-fundo" />
                  </div>
                  <div>
                    <label htmlFor="cartao-nome" className="mb-1 block text-sm font-medium text-tinta/80">
                      Nome impresso
                    </label>
                    <input id="cartao-nome" disabled placeholder="Bloqueado na simulação" className="w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:bg-fundo" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="cartao-validade" className="mb-1 block text-sm font-medium text-tinta/80">
                        Validade
                      </label>
                      <input id="cartao-validade" disabled placeholder="MM/AA" className="w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:bg-fundo" />
                    </div>
                    <div>
                      <label htmlFor="cartao-cvv" className="mb-1 block text-sm font-medium text-tinta/80">
                        CVV
                      </label>
                      <input id="cartao-cvv" disabled placeholder="•••" className="w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:bg-fundo" />
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-center text-sm text-apoio">
                  Os campos estão bloqueados: nenhum dado de cartão é coletado. Clique abaixo para simular o pagamento de{" "}
                  {valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}.
                </p>
                <div className="mt-6 flex justify-between gap-2">
                  <button onClick={() => setEtapa("escolha")} className="rounded-full border border-borda bg-white px-5 py-2.5 text-sm font-medium text-tinta transition hover:-translate-y-px">
                    Voltar
                  </button>
                  <button onClick={concluir} className="rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px">
                    Simular pagamento
                  </button>
                </div>
              </div>
            )}

            {etapa === "concluida" && (
              <div className="mt-6 text-center">
                <p className="text-lg font-medium text-tinta">Doação simulada concluída</p>
                <p className="mt-2 text-sm text-apoio">
                  Obrigado! Você simulou uma doação de {valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} via{" "}
                  {metodo === "pix" ? "Pix" : "cartão de crédito"}. Nenhum valor foi cobrado.
                </p>
                <button onClick={() => setAberto(false)} className="mt-6 rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px">
                  Fechar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
