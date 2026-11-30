"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Novidade = { id: string; titulo: string; texto: string; criado_em: string };

export default function GerenciarNovidades({ entidadeId, novidades }: { entidadeId: string; novidades: Novidade[] }) {
  const router = useRouter();
  const [titulo, setTitulo] = useState("");
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function publicar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    if (titulo.trim().length < 3) return setErro("O título deve ter pelo menos 3 caracteres.");
    if (texto.trim().length < 3) return setErro("O texto deve ter pelo menos 3 caracteres.");

    setSalvando(true);
    const supabase = createClient();
    const { error } = await supabase.from("novidades").insert({ entidade_id: entidadeId, titulo: titulo.trim(), texto: texto.trim() });
    setSalvando(false);
    if (error) return setErro("Erro ao salvar: " + error.message);
    setTitulo("");
    setTexto("");
    router.refresh();
  }

  async function excluir(n: Novidade) {
    if (!confirm('Excluir a novidade "' + n.titulo + '"?')) return;
    const supabase = createClient();
    const { error } = await supabase.from("novidades").delete().eq("id", n.id);
    if (error) return setErro("Erro ao excluir: " + error.message);
    router.refresh();
  }

  const classeCampo =
    "w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none";

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form onSubmit={publicar} className="space-y-4 rounded-2xl border border-borda bg-white p-6 lg:col-span-1">
        <h2 className="font-semibold text-tinta">Nova publicação</h2>
        <div>
          <label htmlFor="titulo" className="mb-1 block text-sm font-medium text-tinta/80">
            Título
          </label>
          <input id="titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="texto" className="mb-1 block text-sm font-medium text-tinta/80">
            Texto
          </label>
          <textarea id="texto" rows={5} value={texto} onChange={(e) => setTexto(e.target.value)} className={classeCampo} />
        </div>
        {erro && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
        <button
          type="submit"
          disabled={salvando}
          className="w-full rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px disabled:opacity-60"
        >
          {salvando ? "Publicando..." : "Publicar"}
        </button>
      </form>

      <div className="lg:col-span-2">
        {novidades.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-borda bg-white p-8 text-center text-suave">Nenhuma novidade publicada.</div>
        ) : (
          <div className="space-y-4">
            {novidades.map((n) => (
              <article key={n.id} className="rounded-2xl border border-borda bg-white p-5">
                <p className="text-xs text-suave">{new Date(n.criado_em).toLocaleDateString("pt-BR")}</p>
                <h3 className="mt-2 font-semibold text-tinta">{n.titulo}</h3>
                <p className="mt-2 whitespace-pre-line text-sm text-apoio">{n.texto}</p>
                <div className="mt-4">
                  <button onClick={() => excluir(n)} className="rounded-full border border-red-200 px-3.5 py-1.5 text-sm text-red-700 hover:bg-red-50">
                    Excluir
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
