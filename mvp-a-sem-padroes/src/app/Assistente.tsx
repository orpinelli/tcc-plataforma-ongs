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
    <section className="mb-8 rounded-lg border border-emerald-200 bg-emerald-50 p-5">
      <h2 className="font-semibold text-gray-900">Pergunte ao assistente</h2>
      <p className="mt-1 text-sm text-gray-600">Ex.: &quot;Quem precisa de ração?&quot; ou &quot;Como o Lar Esperança usou as doações?&quot;</p>
      <form onSubmit={perguntar} className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          value={pergunta}
          onChange={(e) => setPergunta(e.target.value)}
          maxLength={300}
          aria-label="Pergunta para o assistente"
          placeholder="Digite sua pergunta"
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        />
        <button
          type="submit"
          disabled={carregando}
          className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {carregando ? "Pensando..." : "Perguntar"}
        </button>
      </form>
      {erro && <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
      {resposta && (
        <div className="mt-4 rounded-md bg-white p-4 text-sm text-gray-800 shadow-sm">
          <p className="whitespace-pre-line">{resposta}</p>
          {fontes.length > 0 && (
            <p className="mt-3 text-xs text-gray-500">
              Fontes:{" "}
              {fontes.map((f, i) => (
                <span key={f.slug}>
                  {i > 0 && ", "}
                  <Link href={"/" + f.slug} className="font-medium text-emerald-700 hover:underline">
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
