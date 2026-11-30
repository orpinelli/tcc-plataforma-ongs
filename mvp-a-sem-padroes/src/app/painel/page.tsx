import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import FormEntidade from "./FormEntidade";

export default async function Painel() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: entidade } = await supabase.from("entidades").select("*").eq("dono_id", user.id).maybeSingle();

  if (!entidade) {
    const { data: perfil } = await supabase.from("perfis").select("papel").eq("id", user.id).single();
    if (perfil?.papel === "admin") redirect("/admin");
    return (
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-900">Cadastre sua entidade</h1>
        <p className="mt-1 mb-6 text-sm text-gray-600">Após o envio, a administração analisa e aprova o cadastro.</p>
        <FormEntidade />
      </div>
    );
  }

  const { data: necessidades } = await supabase.from("necessidades").select("status").eq("entidade_id", entidade.id);
  const { data: prestacoes } = await supabase.from("prestacoes_contas").select("valor").eq("entidade_id", entidade.id);

  const abertas = (necessidades ?? []).filter((n) => n.status === "aberta").length;
  let total = 0;
  for (const p of prestacoes ?? []) total += Number(p.valor);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-gray-900">{entidade.nome}</h1>
        {entidade.status === "aprovada" && (
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">Aprovada</span>
        )}
        {entidade.status === "pendente" && (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">Aguardando aprovação</span>
        )}
        {entidade.status === "rejeitada" && (
          <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">Rejeitada</span>
        )}
      </div>
      {entidade.status === "aprovada" ? (
        <p className="mt-2 text-sm text-gray-600">
          Página pública:{" "}
          <Link href={"/" + entidade.slug} className="font-medium text-emerald-700 hover:underline">
            /{entidade.slug}
          </Link>
        </p>
      ) : (
        <p className="mt-2 text-sm text-gray-600">A página pública fica visível após a aprovação.</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Necessidades abertas</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{abertas}</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Necessidades cadastradas</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{(necessidades ?? []).length}</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total prestado em contas</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
        </div>
      </div>
    </div>
  );
}
