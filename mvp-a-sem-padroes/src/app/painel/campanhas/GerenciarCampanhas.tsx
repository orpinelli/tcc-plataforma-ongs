"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Campanha = {
  id: string;
  titulo: string;
  descricao: string;
  meta: number;
  arrecadado: number;
  termina_em: string;
};

export default function GerenciarCampanhas({ entidadeId, campanhas, hoje }: { entidadeId: string; campanhas: Campanha[]; hoje: string }) {
  const router = useRouter();
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [meta, setMeta] = useState("");
  const [terminaEm, setTerminaEm] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function criar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    const numero = Number(meta.replace(",", "."));
    if (titulo.trim().length < 3) return setErro("O título deve ter pelo menos 3 caracteres.");
    if (!numero || numero <= 0) return setErro("A meta deve ser maior que zero.");
    if (!terminaEm) return setErro("Informe a data de término.");
    if (terminaEm < hoje) return setErro("A data de término não pode estar no passado.");

    setSalvando(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("campanhas")
      .insert({ entidade_id: entidadeId, titulo: titulo.trim(), descricao: descricao.trim(), meta: numero, termina_em: terminaEm });
    setSalvando(false);
    if (error) return setErro("Erro ao salvar: " + error.message);
    setTitulo("");
    setDescricao("");
    setMeta("");
    setTerminaEm("");
    router.refresh();
  }

  async function excluir(c: Campanha) {
    if (!confirm('Excluir a campanha "' + c.titulo + '"?')) return;
    const supabase = createClient();
    const { error } = await supabase.from("campanhas").delete().eq("id", c.id);
    if (error) return setErro("Erro ao excluir: " + error.message);
    router.refresh();
  }

  const classeCampo =
    "w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none";

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form onSubmit={criar} className="space-y-4 rounded-2xl border border-borda bg-white p-6 lg:col-span-1">
        <h2 className="font-semibold text-tinta">Nova campanha</h2>
        <div>
          <label htmlFor="titulo" className="mb-1 block text-sm font-medium text-tinta/80">
            Título
          </label>
          <input id="titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="descricao" className="mb-1 block text-sm font-medium text-tinta/80">
            Descrição
          </label>
          <textarea id="descricao" rows={3} value={descricao} onChange={(e) => setDescricao(e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="meta" className="mb-1 block text-sm font-medium text-tinta/80">
            Meta (R$)
          </label>
          <input id="meta" inputMode="decimal" value={meta} onChange={(e) => setMeta(e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="termina_em" className="mb-1 block text-sm font-medium text-tinta/80">
            Termina em
          </label>
          <input id="termina_em" type="date" value={terminaEm} onChange={(e) => setTerminaEm(e.target.value)} className={classeCampo} />
        </div>
        {erro && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
        <button
          type="submit"
          disabled={salvando}
          className="w-full rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px disabled:opacity-60"
        >
          {salvando ? "Salvando..." : "Criar campanha"}
        </button>
      </form>

      <div className="lg:col-span-2">
        {campanhas.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-borda bg-white p-8 text-center text-suave">Nenhuma campanha criada.</div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {campanhas.map((c) => {
              const percentual = Math.min(100, Math.round((Number(c.arrecadado) / Number(c.meta)) * 100));
              const dias = Math.round((Date.parse(c.termina_em) - Date.parse(hoje)) / 86400000);
              let prazo = "Faltam " + dias + " dias";
              if (dias < 0) prazo = "Encerrada";
              else if (dias === 0) prazo = "Termina hoje";
              else if (dias === 1) prazo = "Falta 1 dia";
              return (
                <div key={c.id} className="rounded-2xl border border-borda bg-white p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-tinta">{c.titulo}</h3>
                    {dias < 0 ? (
                      <span className="shrink-0 rounded-full border border-borda bg-fundo px-2.5 py-0.5 text-xs font-medium text-apoio">{prazo}</span>
                    ) : (
                      <span className="shrink-0 rounded-full bg-tinta px-2.5 py-0.5 text-xs font-medium text-white">{prazo}</span>
                    )}
                  </div>
                  {c.descricao && <p className="mt-2 text-sm text-apoio">{c.descricao}</p>}
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-borda">
                    <div className="h-full rounded-full bg-tinta" style={{ width: percentual + "%" }} />
                  </div>
                  <p className="mt-2 text-sm text-tinta/80">
                    {Number(c.arrecadado).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
                      " de " +
                      Number(c.meta).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    <span className="ml-2 text-suave">({percentual}%)</span>
                  </p>
                  <p className="mt-1 text-xs text-suave">Termina em {new Date(c.termina_em + "T00:00:00").toLocaleDateString("pt-BR")}</p>
                  <div className="mt-4">
                    <button
                      onClick={() => excluir(c)}
                      className="rounded-full border border-red-200 px-3.5 py-1.5 text-sm text-red-700 hover:bg-red-50"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
