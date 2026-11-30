"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Dados = {
  id?: string;
  nome: string;
  slug: string;
  causa: string;
  descricao: string;
  historia: string;
  cidade: string;
  uf: string;
  email_contato: string;
  telefone: string;
};

const vazio: Dados = { nome: "", slug: "", causa: "", descricao: "", historia: "", cidade: "", uf: "", email_contato: "", telefone: "" };

export default function FormEntidade({ entidade }: { entidade?: Dados }) {
  const router = useRouter();
  const [dados, setDados] = useState<Dados>(entidade ?? vazio);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [salvando, setSalvando] = useState(false);

  function alterar(campo: keyof Dados, valor: string) {
    const novo = { ...dados, [campo]: valor };
    if (campo === "nome" && !entidade) {
      novo.slug = valor
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }
    setDados(novo);
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setSucesso("");
    if (dados.nome.trim().length < 3) return setErro("O nome deve ter pelo menos 3 caracteres.");
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(dados.slug) || dados.slug.length < 3)
      return setErro("O endereço deve ter letras minúsculas, números e hífens.");
    if (["entrar", "cadastrar", "painel", "admin", "sair", "api"].includes(dados.slug)) return setErro("Este endereço é reservado.");
    if (!dados.causa.trim()) return setErro("Informe a causa da entidade.");
    if (dados.uf && !/^[A-Za-z]{2}$/.test(dados.uf)) return setErro("A UF deve ter 2 letras.");
    if (dados.email_contato && !dados.email_contato.includes("@")) return setErro("E-mail de contato inválido.");

    setSalvando(true);
    const supabase = createClient();
    const registro = {
      nome: dados.nome.trim(),
      slug: dados.slug,
      causa: dados.causa.trim(),
      descricao: dados.descricao.trim(),
      historia: dados.historia.trim(),
      cidade: dados.cidade.trim(),
      uf: dados.uf.toUpperCase(),
      email_contato: dados.email_contato.trim(),
      telefone: dados.telefone.trim(),
    };

    let error;
    if (entidade?.id) {
      ({ error } = await supabase.from("entidades").update(registro).eq("id", entidade.id));
    } else {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      ({ error } = await supabase.from("entidades").insert({ ...registro, dono_id: user!.id }));
    }
    setSalvando(false);

    if (error) {
      if (error.code === "23505") return setErro("Este endereço já está em uso. Escolha outro.");
      return setErro("Erro ao salvar: " + error.message);
    }
    setSucesso("Dados salvos com sucesso.");
    await fetch("/api/assistente/indexar", { method: "POST" });
    router.refresh();
  }

  const classeCampo =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200";

  return (
    <form onSubmit={salvar} className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className="mb-1 block text-sm font-medium text-gray-700">
            Nome da entidade
          </label>
          <input id="nome" value={dados.nome} onChange={(e) => alterar("nome", e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="slug" className="mb-1 block text-sm font-medium text-gray-700">
            Endereço da página (/{dados.slug || "nome"})
          </label>
          <input id="slug" value={dados.slug} onChange={(e) => alterar("slug", e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="causa" className="mb-1 block text-sm font-medium text-gray-700">
            Causa
          </label>
          <input id="causa" value={dados.causa} onChange={(e) => alterar("causa", e.target.value)} placeholder="Ex.: Idosos, Educação" className={classeCampo} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2">
            <label htmlFor="cidade" className="mb-1 block text-sm font-medium text-gray-700">
              Cidade
            </label>
            <input id="cidade" value={dados.cidade} onChange={(e) => alterar("cidade", e.target.value)} className={classeCampo} />
          </div>
          <div>
            <label htmlFor="uf" className="mb-1 block text-sm font-medium text-gray-700">
              UF
            </label>
            <input id="uf" maxLength={2} value={dados.uf} onChange={(e) => alterar("uf", e.target.value)} className={classeCampo} />
          </div>
        </div>
        <div>
          <label htmlFor="email_contato" className="mb-1 block text-sm font-medium text-gray-700">
            E-mail de contato
          </label>
          <input id="email_contato" value={dados.email_contato} onChange={(e) => alterar("email_contato", e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="telefone" className="mb-1 block text-sm font-medium text-gray-700">
            Telefone
          </label>
          <input id="telefone" value={dados.telefone} onChange={(e) => alterar("telefone", e.target.value)} className={classeCampo} />
        </div>
      </div>
      <div>
        <label htmlFor="descricao" className="mb-1 block text-sm font-medium text-gray-700">
          Descrição curta
        </label>
        <textarea id="descricao" rows={2} value={dados.descricao} onChange={(e) => alterar("descricao", e.target.value)} className={classeCampo} />
      </div>
      <div>
        <label htmlFor="historia" className="mb-1 block text-sm font-medium text-gray-700">
          História
        </label>
        <textarea id="historia" rows={5} value={dados.historia} onChange={(e) => alterar("historia", e.target.value)} className={classeCampo} />
      </div>
      {erro && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
      {sucesso && <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{sucesso}</p>}
      <button
        type="submit"
        disabled={salvando}
        className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
      >
        {salvando ? "Salvando..." : entidade ? "Salvar alterações" : "Enviar cadastro"}
      </button>
    </form>
  );
}
