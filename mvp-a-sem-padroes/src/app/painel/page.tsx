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
        <h1 className="text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Cadastre sua entidade</h1>
        <p className="mt-1 mb-6 text-sm text-apoio">Após o envio, a administração analisa e aprova o cadastro.</p>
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
        <h1 className="text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">{entidade.nome}</h1>
        {entidade.status === "aprovada" && (
          <span className="rounded-full bg-tinta px-2.5 py-0.5 text-xs font-medium text-white">Aprovada</span>
        )}
        {entidade.status === "pendente" && (
          <span className="rounded-full border border-dashed border-suave bg-white px-2.5 py-0.5 text-xs font-medium text-apoio">Aguardando aprovação</span>
        )}
        {entidade.status === "rejeitada" && (
          <span className="rounded-full border border-red-200 bg-white px-2.5 py-0.5 text-xs font-medium text-red-700">Rejeitada</span>
        )}
      </div>
      {entidade.status === "aprovada" ? (
        <p className="mt-2 text-sm text-apoio">
          Página pública:{" "}
          <Link href={"/" + entidade.slug} className="font-medium text-tinta hover:underline">
            /{entidade.slug}
          </Link>
        </p>
      ) : (
        <p className="mt-2 text-sm text-apoio">A página pública fica visível após a aprovação.</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-borda bg-white p-5">
          <p className="text-sm text-suave">Necessidades abertas</p>
          <p className="mt-1 text-2xl font-medium tracking-tight text-tinta">{abertas}</p>
        </div>
        <div className="rounded-2xl border border-borda bg-white p-5">
          <p className="text-sm text-suave">Necessidades cadastradas</p>
          <p className="mt-1 text-2xl font-medium tracking-tight text-tinta">{(necessidades ?? []).length}</p>
        </div>
        <div className="rounded-2xl border border-borda bg-white p-5">
          <p className="text-sm text-suave">Total prestado em contas</p>
          <p className="mt-1 text-2xl font-medium tracking-tight text-tinta">{total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
        </div>
      </div>
    </div>
  );
}
