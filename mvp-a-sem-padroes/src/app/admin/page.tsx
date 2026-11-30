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
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-20">
      <h1 className="text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Administração</h1>
      <p className="mt-1 text-sm text-apoio">Aprove ou rejeite os cadastros de entidades.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-borda bg-white p-5">
          <p className="text-sm text-suave">Pendentes</p>
          <p className="mt-1 text-2xl font-medium tracking-tight text-tinta">{pendentes}</p>
        </div>
        <div className="rounded-2xl border border-borda bg-white p-5">
          <p className="text-sm text-suave">Aprovadas</p>
          <p className="mt-1 text-2xl font-medium tracking-tight text-tinta">{aprovadas}</p>
        </div>
        <div className="rounded-2xl border border-borda bg-white p-5">
          <p className="text-sm text-suave">Rejeitadas</p>
          <p className="mt-1 text-2xl font-medium tracking-tight text-tinta">{rejeitadas}</p>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-borda bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-fundo text-apoio">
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
              <tr key={e.id} className="border-t border-borda">
                <td className="px-4 py-2 font-medium text-tinta">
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
                    <span className="rounded-full bg-tinta px-2.5 py-0.5 text-xs font-medium text-white">Aprovada</span>
                  )}
                  {e.status === "pendente" && (
                    <span className="rounded-full border border-dashed border-suave bg-white px-2.5 py-0.5 text-xs font-medium text-apoio">Pendente</span>
                  )}
                  {e.status === "rejeitada" && (
                    <span className="rounded-full border border-red-200 bg-white px-2.5 py-0.5 text-xs font-medium text-red-700">Rejeitada</span>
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
