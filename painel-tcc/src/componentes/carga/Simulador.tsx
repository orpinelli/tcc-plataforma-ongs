"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LIMITES, type ResultadoCarga } from "@/lib/carga-tipos";
import { ResultadoTeste } from "./ResultadoTeste";

export function Simulador({ ultimo }: { ultimo: ResultadoCarga | null }) {
  const router = useRouter();
  const [usuarios, setUsuarios] = useState(50);
  const [duracao, setDuracao] = useState(15);
  const [rodando, setRodando] = useState(false);
  const [decorrido, setDecorrido] = useState(0);
  const [erro, setErro] = useState("");
  const [resultado, setResultado] = useState<ResultadoCarga | null>(ultimo);

  useEffect(() => {
    if (!rodando) return;
    const inicio = Date.now();
    const id = setInterval(() => setDecorrido((Date.now() - inicio) / 1000), 200);
    return () => clearInterval(id);
  }, [rodando]);

  async function iniciar() {
    setErro("");
    setDecorrido(0);
    setRodando(true);
    try {
      const r = await fetch("/api/carga", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ usuarios, duracao }) });
      const dados = await r.json();
      if (!r.ok) setErro(dados.erro ?? "Não foi possível rodar o teste.");
      else {
        setResultado(dados);
        router.refresh();
      }
    } catch {
      setErro("Não foi possível rodar o teste.");
    } finally {
      setRodando(false);
    }
  }

  const opcao = (ativo: boolean) =>
    ativo ? { background: "#191919", color: "#fff", borderColor: "#191919" } : { borderColor: "var(--border)", background: "var(--surface-1)" };

  return (
    <div className="space-y-6">
      <div className="cartao space-y-4 p-5">
        <div className="flex flex-wrap items-end gap-6">
          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold">Usuários simulados em cada MVP</legend>
            <div className="flex gap-2">
              {LIMITES.usuarios.map((n) => (
                <button key={n} disabled={rodando} onClick={() => setUsuarios(n)} aria-pressed={usuarios === n} className="rounded-full border px-3 py-1.5 text-sm" style={opcao(usuarios === n)}>
                  {n}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold">Duração</legend>
            <div className="flex gap-2">
              {LIMITES.duracoes.map((s) => (
                <button key={s} disabled={rodando} onClick={() => setDuracao(s)} aria-pressed={duracao === s} className="rounded-full border px-3 py-1.5 text-sm" style={opcao(duracao === s)}>
                  {s} s
                </button>
              ))}
            </div>
          </fieldset>
          <button
            onClick={iniciar}
            disabled={rodando}
            className="rounded-full px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
            style={{ background: "#191919" }}
          >
            {rodando ? "Rodando..." : "Iniciar teste"}
          </button>
        </div>
        {rodando && (
          <div>
            <div className="h-2 overflow-hidden rounded" style={{ background: "var(--track)" }}>
              <div className="h-full transition-all" style={{ width: `${Math.min(100, (decorrido / (duracao + 5)) * 100)}%`, background: "#191919" }} />
            </div>
            <p className="mt-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
              {usuarios} usuários em cada MVP navegando ao mesmo tempo · {Math.floor(decorrido)} s de {duracao} s
              {decorrido > duracao ? " · aguardando as últimas respostas" : ""}
            </p>
          </div>
        )}
        {erro && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
      </div>
      {resultado && <ResultadoTeste resultado={resultado} />}
    </div>
  );
}
