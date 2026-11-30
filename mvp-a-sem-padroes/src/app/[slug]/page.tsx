import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function PaginaEntidade({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: entidade } = await supabase.from("entidades").select("*").eq("slug", slug).eq("status", "aprovada").maybeSingle();
  if (!entidade) notFound();

  const { data: necessidades } = await supabase
    .from("necessidades")
    .select("*")
    .eq("entidade_id", entidade.id)
    .order("status")
    .order("criado_em", { ascending: false });

  const { data: prestacoes } = await supabase
    .from("prestacoes_contas")
    .select("*")
    .eq("entidade_id", entidade.id)
    .order("data", { ascending: false });

  let totalGasto = 0;
  for (const p of prestacoes ?? []) totalGasto += Number(p.valor);

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">{entidade.causa}</span>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">{entidade.nome}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {entidade.cidade}
          {entidade.uf ? " - " + entidade.uf : ""}
        </p>
        <p className="mt-4 text-gray-700">{entidade.descricao}</p>
        {entidade.historia && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-900">Nossa história</h2>
            <p className="mt-2 whitespace-pre-line text-gray-700">{entidade.historia}</p>
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-600">
          {entidade.email_contato && <span>E-mail: {entidade.email_contato}</span>}
          {entidade.telefone && <span>Telefone: {entidade.telefone}</span>}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-gray-900">O que precisamos</h2>
        {!necessidades || necessidades.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
            Nenhuma necessidade cadastrada no momento.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {necessidades.map((n) => {
              const percentual = Math.min(100, Math.round((Number(n.arrecadado) / Number(n.meta)) * 100));
              return (
                <div key={n.id} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-gray-900">{n.titulo}</h3>
                    {n.tipo === "dinheiro" ? (
                      <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-medium text-sky-800">Dinheiro</span>
                    ) : n.tipo === "voluntariado" ? (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">Voluntariado</span>
                    ) : (
                      <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-medium text-violet-800">Item</span>
                    )}
                  </div>
                  {n.descricao && <p className="mt-2 text-sm text-gray-600">{n.descricao}</p>}
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: percentual + "%" }} />
                  </div>
                  <p className="mt-2 text-sm text-gray-700">
                    {n.tipo === "dinheiro"
                      ? Number(n.arrecadado).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
                        " de " +
                        Number(n.meta).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
                      : n.tipo === "voluntariado"
                        ? Number(n.arrecadado).toLocaleString("pt-BR") + " de " + Number(n.meta).toLocaleString("pt-BR") + " voluntários"
                        : Number(n.arrecadado).toLocaleString("pt-BR") + " de " + Number(n.meta).toLocaleString("pt-BR") + " " + n.unidade}
                    <span className="ml-2 text-gray-500">({percentual}%)</span>
                  </p>
                  {n.status === "concluida" && <p className="mt-2 text-sm font-medium text-emerald-700">Meta atingida. Obrigado!</p>}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-1 text-xl font-semibold text-gray-900">Prestação de contas</h2>
        <p className="mb-4 text-sm text-gray-600">
          Total aplicado: <strong>{totalGasto.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</strong>
        </p>
        {!prestacoes || prestacoes.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
            Nenhum gasto registrado ainda.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-2 font-medium">Data</th>
                  <th className="px-4 py-2 font-medium">Descrição</th>
                  <th className="px-4 py-2 font-medium">Categoria</th>
                  <th className="px-4 py-2 text-right font-medium">Valor</th>
                </tr>
              </thead>
              <tbody>
                {prestacoes.map((p) => (
                  <tr key={p.id} className="border-t border-gray-100">
                    <td className="px-4 py-2">{new Date(p.data + "T00:00:00").toLocaleDateString("pt-BR")}</td>
                    <td className="px-4 py-2">{p.descricao}</td>
                    <td className="px-4 py-2">{p.categoria}</td>
                    <td className="px-4 py-2 text-right">{Number(p.valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
