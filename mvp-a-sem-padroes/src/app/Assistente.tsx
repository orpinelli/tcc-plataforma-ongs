"use client";

import Link from "next/link";
import { useState } from "react";

export default function Assistente() {
  const [pergunta, setPergunta] = useState("");
  const [resposta, setResposta] = useState("");
  const [fontes, setFontes] = useState<{ nome: string; slug: string }[]>([]);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function perguntar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setResposta("");
    setFontes([]);
    if (pergunta.trim().length < 3) {
      setErro("Escreva uma pergunta.");
      return;
    }
    setCarregando(true);
    try {
      const r = await fetch("/api/assistente", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pergunta }),
      });
      const dados = await r.json();
      if (!r.ok) {
        setErro(dados.erro ?? "Não foi possível responder agora.");
      } else {
        setResposta(dados.resposta);
        setFontes(dados.fontes ?? []);
      }
    } catch {
      setErro("Não foi possível responder agora.");
    }
    setCarregando(false);
  }

  return (
    <section className="mb-8 rounded-2xl border border-borda bg-white p-5">
      <h2 className="font-semibold text-tinta">Pergunte ao assistente</h2>
      <p className="mt-1 text-sm text-apoio">Ex.: &quot;Quais projetos o Rotaract Club Araras-União tem?&quot; ou &quot;Quem faz ações contra hepatites em Limeira?&quot;</p>
      <form onSubmit={perguntar} className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          value={pergunta}
          onChange={(e) => setPergunta(e.target.value)}
          maxLength={300}
          aria-label="Pergunta para o assistente"
          placeholder="Digite sua pergunta"
          className="w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none"
        />
        <button
          type="submit"
          disabled={carregando}
          className="rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px disabled:opacity-60"
        >
          {carregando ? "Pensando..." : "Perguntar"}
        </button>
      </form>
      {erro && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
      {resposta && (
        <div className="mt-4 rounded-2xl bg-white p-4 text-sm text-tinta">
          <p className="whitespace-pre-line">{resposta}</p>
          {fontes.length > 0 && (
            <p className="mt-3 text-xs text-suave">
              Fontes:{" "}
              {fontes.map((f, i) => (
                <span key={f.slug}>
                  {i > 0 && ", "}
                  <Link href={"/" + f.slug} className="font-medium text-tinta hover:underline">
                    {f.nome}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
