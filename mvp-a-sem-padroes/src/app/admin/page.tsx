import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BotoesStatus from "./BotoesStatus";

export default async function Admin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: perfil } = await supabase.from("perfis").select("papel").eq("id", user.id).single();
  if (perfil?.papel !== "admin") redirect("/painel");

  const { data: entidades } = await supabase
    .from("entidades")
    .select("id, slug, nome, causa, cidade, uf, status, criado_em")
    .order("criado_em", { ascending: false });

  const lista = entidades ?? [];
  const pendentes = lista.filter((e) => e.status === "pendente").length;
  const aprovadas = lista.filter((e) => e.status === "aprovada").length;
  const rejeitadas = lista.filter((e) => e.status === "rejeitada").length;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Administração</h1>
      <p className="mt-1 text-sm text-gray-600">Aprove ou rejeite os cadastros de entidades.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pendentes</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{pendentes}</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Aprovadas</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{aprovadas}</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Rejeitadas</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{rejeitadas}</p>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-2 font-medium">Entidade</th>
              <th className="px-4 py-2 font-medium">Causa</th>
              <th className="px-4 py-2 font-medium">Cidade</th>
              <th className="px-4 py-2 font-medium">Status</th>
              <th className="px-4 py-2 text-right font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((e) => (
              <tr key={e.id} className="border-t border-gray-100">
                <td className="px-4 py-2 font-medium text-gray-900">
                  {e.status === "aprovada" ? (
                    <Link href={"/" + e.slug} className="hover:underline">
                      {e.nome}
                    </Link>
                  ) : (
                    e.nome
                  )}
                </td>
                <td className="px-4 py-2">{e.causa}</td>
                <td className="px-4 py-2">
                  {e.cidade}
                  {e.uf ? " - " + e.uf : ""}
                </td>
                <td className="px-4 py-2">
                  {e.status === "aprovada" && (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">Aprovada</span>
                  )}
                  {e.status === "pendente" && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">Pendente</span>
                  )}
                  {e.status === "rejeitada" && (
                    <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">Rejeitada</span>
                  )}
                </td>
                <td className="px-4 py-2 text-right">
                  <BotoesStatus id={e.id} status={e.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
