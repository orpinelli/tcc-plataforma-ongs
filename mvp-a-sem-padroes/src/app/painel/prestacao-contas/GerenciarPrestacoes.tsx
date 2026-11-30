"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Prestacao = {
  id: string;
  data: string;
  descricao: string;
  categoria: string;
  valor: number;
};

export default function GerenciarPrestacoes({ entidadeId, prestacoes }: { entidadeId: string; prestacoes: Prestacao[] }) {
  const router = useRouter();
  const [data, setData] = useState(new Date().toISOString().slice(0, 10));
  const [descricao, setDescricao] = useState("");
  const [categoria, setCategoria] = useState("Alimentação");
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  let total = 0;
  for (const p of prestacoes) total += Number(p.valor);

  async function criar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    const numero = Number(valor.replace(",", "."));
    if (!data) return setErro("Informe a data.");
    if (descricao.trim().length < 3) return setErro("A descrição deve ter pelo menos 3 caracteres.");
    if (!numero || numero <= 0) return setErro("O valor deve ser maior que zero.");

    setSalvando(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("prestacoes_contas")
      .insert({ entidade_id: entidadeId, data, descricao: descricao.trim(), categoria, valor: numero });
    setSalvando(false);
    if (error) return setErro("Erro ao salvar: " + error.message);
    setDescricao("");
    setValor("");
    await fetch("/api/assistente/indexar", { method: "POST" });
    router.refresh();
  }

  async function excluir(p: Prestacao) {
    if (!confirm('Excluir o registro "' + p.descricao + '"?')) return;
    const supabase = createClient();
    const { error } = await supabase.from("prestacoes_contas").delete().eq("id", p.id);
    if (error) return setErro("Erro ao excluir: " + error.message);
    await fetch("/api/assistente/indexar", { method: "POST" });
    router.refresh();
  }

  const classeCampo =
    "w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none";

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form onSubmit={criar} className="space-y-4 rounded-2xl border border-borda bg-white p-6 lg:col-span-1">
        <h2 className="font-semibold text-tinta">Novo gasto</h2>
        <div>
          <label htmlFor="data" className="mb-1 block text-sm font-medium text-tinta/80">
            Data
          </label>
          <input id="data" type="date" value={data} onChange={(e) => setData(e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="descricao" className="mb-1 block text-sm font-medium text-tinta/80">
            Descrição
          </label>
          <input id="descricao" value={descricao} onChange={(e) => setDescricao(e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="categoria" className="mb-1 block text-sm font-medium text-tinta/80">
            Categoria
          </label>
          <select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)} className={classeCampo}>
            <option>Alimentação</option>
            <option>Saúde</option>
            <option>Educação</option>
            <option>Manutenção</option>
            <option>Outros</option>
          </select>
        </div>
        <div>
          <label htmlFor="valor" className="mb-1 block text-sm font-medium text-tinta/80">
            Valor (R$)
          </label>
          <input id="valor" inputMode="decimal" value={valor} onChange={(e) => setValor(e.target.value)} className={classeCampo} />
        </div>
        {erro && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
        <button
          type="submit"
          disabled={salvando}
          className="w-full rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px disabled:opacity-60"
        >
          {salvando ? "Salvando..." : "Registrar"}
        </button>
      </form>

      <div className="lg:col-span-2">
        <p className="mb-3 text-sm text-apoio">
          Total aplicado: <strong>{total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</strong>
        </p>
        {prestacoes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-borda bg-white p-8 text-center text-suave">Nenhum gasto registrado.</div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-borda bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-fundo text-apoio">
                <tr>
                  <th className="px-4 py-2 font-medium">Data</th>
                  <th className="px-4 py-2 font-medium">Descrição</th>
                  <th className="px-4 py-2 font-medium">Categoria</th>
                  <th className="px-4 py-2 text-right font-medium">Valor</th>
                  <th className="px-4 py-2" />
                </tr>
              </thead>
              <tbody>
                {prestacoes.map((p) => (
                  <tr key={p.id} className="border-t border-borda">
                    <td className="px-4 py-2">{new Date(p.data + "T00:00:00").toLocaleDateString("pt-BR")}</td>
                    <td className="px-4 py-2">{p.descricao}</td>
                    <td className="px-4 py-2">{p.categoria}</td>
                    <td className="px-4 py-2 text-right">{Number(p.valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
                    <td className="px-4 py-2 text-right">
                      <button onClick={() => excluir(p)} className="text-sm text-red-700 hover:underline">
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
