"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Necessidade = {
  id: string;
  tipo: string;
  titulo: string;
  descricao: string;
  meta: number;
  arrecadado: number;
  unidade: string;
  status: string;
};

export default function GerenciarNecessidades({ entidadeId, necessidades }: { entidadeId: string; necessidades: Necessidade[] }) {
  const router = useRouter();
  const [tipo, setTipo] = useState("dinheiro");
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [meta, setMeta] = useState("");
  const [unidade, setUnidade] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [valores, setValores] = useState<Record<string, string>>({});

  async function criar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    const valorMeta = Number(meta.replace(",", "."));
    if (titulo.trim().length < 3) return setErro("O título deve ter pelo menos 3 caracteres.");
    if (!valorMeta || valorMeta <= 0) return setErro("A meta deve ser maior que zero.");
    if (tipo === "item" && !unidade.trim()) return setErro("Informe a unidade (ex.: kg, pacotes).");

    setSalvando(true);
    const supabase = createClient();
    const { error } = await supabase.from("necessidades").insert({
      entidade_id: entidadeId,
      tipo,
      titulo: titulo.trim(),
      descricao: descricao.trim(),
      meta: valorMeta,
      unidade: tipo === "item" ? unidade.trim() : "",
    });
    setSalvando(false);
    if (error) return setErro("Erro ao salvar: " + error.message);
    setTitulo("");
    setDescricao("");
    setMeta("");
    setUnidade("");
    await fetch("/api/assistente/indexar", { method: "POST" });
    router.refresh();
  }

  async function atualizarArrecadado(n: Necessidade) {
    setErro("");
    const valor = Number((valores[n.id] ?? "").replace(",", "."));
    if (isNaN(valor) || valor < 0) return setErro("Informe um valor arrecadado válido.");
    const supabase = createClient();
    const { error } = await supabase
      .from("necessidades")
      .update({ arrecadado: valor, status: valor >= Number(n.meta) ? "concluida" : "aberta" })
      .eq("id", n.id);
    if (error) return setErro("Erro ao atualizar: " + error.message);
    setValores({ ...valores, [n.id]: "" });
    await fetch("/api/assistente/indexar", { method: "POST" });
    router.refresh();
  }

  async function alternarStatus(n: Necessidade) {
    const supabase = createClient();
    const { error } = await supabase
      .from("necessidades")
      .update({ status: n.status === "aberta" ? "concluida" : "aberta" })
      .eq("id", n.id);
    if (error) return setErro("Erro ao atualizar: " + error.message);
    await fetch("/api/assistente/indexar", { method: "POST" });
    router.refresh();
  }

  async function excluir(n: Necessidade) {
    if (!confirm('Excluir a necessidade "' + n.titulo + '"?')) return;
    const supabase = createClient();
    const { error } = await supabase.from("necessidades").delete().eq("id", n.id);
    if (error) return setErro("Erro ao excluir: " + error.message);
    await fetch("/api/assistente/indexar", { method: "POST" });
    router.refresh();
  }

  const classeCampo =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200";

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form onSubmit={criar} className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm lg:col-span-1">
        <h2 className="font-semibold text-gray-900">Nova necessidade</h2>
        <div>
          <label htmlFor="tipo" className="mb-1 block text-sm font-medium text-gray-700">
            Tipo
          </label>
          <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} className={classeCampo}>
            <option value="dinheiro">Dinheiro</option>
            <option value="item">Item</option>
            <option value="voluntariado">Voluntariado</option>
          </select>
        </div>
        <div>
          <label htmlFor="titulo" className="mb-1 block text-sm font-medium text-gray-700">
            Título
          </label>
          <input id="titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="descricao" className="mb-1 block text-sm font-medium text-gray-700">
            Descrição
          </label>
          <textarea id="descricao" rows={2} value={descricao} onChange={(e) => setDescricao(e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="meta" className="mb-1 block text-sm font-medium text-gray-700">
            {tipo === "dinheiro" ? "Meta (R$)" : tipo === "voluntariado" ? "Pessoas necessárias" : "Quantidade necessária"}
          </label>
          <input id="meta" inputMode="decimal" value={meta} onChange={(e) => setMeta(e.target.value)} className={classeCampo} />
        </div>
        {tipo === "item" && (
          <div>
            <label htmlFor="unidade" className="mb-1 block text-sm font-medium text-gray-700">
              Unidade
            </label>
            <input id="unidade" value={unidade} onChange={(e) => setUnidade(e.target.value)} placeholder="kg, pacotes, kits" className={classeCampo} />
          </div>
        )}
        {erro && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
        <button
          type="submit"
          disabled={salvando}
          className="w-full rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {salvando ? "Salvando..." : "Adicionar"}
        </button>
      </form>

      <div className="space-y-3 lg:col-span-2">
        {necessidades.length === 0 && (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
            Nenhuma necessidade cadastrada.
          </div>
        )}
        {necessidades.map((n) => (
          <div key={n.id} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">{n.titulo}</h3>
                {n.tipo === "dinheiro" ? (
                  <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-medium text-sky-800">Dinheiro</span>
                ) : n.tipo === "voluntariado" ? (
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">Voluntariado</span>
                ) : (
                  <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-medium text-violet-800">Item</span>
                )}
                {n.status === "concluida" && (
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">Concluída</span>
                )}
              </div>
              <div className="flex gap-2">
                <button onClick={() => alternarStatus(n)} className="rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50">
                  {n.status === "aberta" ? "Concluir" : "Reabrir"}
                </button>
                <button onClick={() => excluir(n)} className="rounded-md border border-red-200 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50">
                  Excluir
                </button>
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-700">
              {n.tipo === "dinheiro"
                ? Number(n.arrecadado).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
                  " de " +
                  Number(n.meta).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
                : n.tipo === "voluntariado"
                  ? Number(n.arrecadado).toLocaleString("pt-BR") + " de " + Number(n.meta).toLocaleString("pt-BR") + " voluntários"
                  : Number(n.arrecadado).toLocaleString("pt-BR") + " de " + Number(n.meta).toLocaleString("pt-BR") + " " + n.unidade}
            </p>
            <div className="mt-3 flex gap-2">
              <input
                inputMode="decimal"
                aria-label={"Novo valor arrecadado de " + n.titulo}
                placeholder="Novo total arrecadado"
                value={valores[n.id] ?? ""}
                onChange={(e) => setValores({ ...valores, [n.id]: e.target.value })}
                className="w-48 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              />
              <button onClick={() => atualizarArrecadado(n)} className="rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700">
                Atualizar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
