import { createClient } from "@/lib/supabase/server";
import Assistente from "./Assistente";
import ListaEntidades from "./ListaEntidades";

export default async function Home() {
  const supabase = await createClient();
  const { data: entidades, error } = await supabase
    .from("entidades")
    .select("id, slug, nome, causa, descricao, cidade, uf, necessidades(id, status)")
    .eq("status", "aprovada")
    .order("nome");

  if (error) {
    return <p className="rounded-md bg-red-50 p-4 text-red-700">Erro ao carregar entidades: {error.message}</p>;
  }

  const lista = (entidades ?? []).map((e) => ({
    id: e.id,
    slug: e.slug,
    nome: e.nome,
    causa: e.causa,
    descricao: e.descricao,
    cidade: e.cidade,
    uf: e.uf,
    necessidadesAbertas: (e.necessidades ?? []).filter((n: { status: string }) => n.status === "aberta").length,
  }));

  return (
    <div>
      <section className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Encontre uma causa para apoiar</h1>
        <p className="mt-2 text-gray-600">Veja o que cada entidade precisa e como os recursos recebidos estão sendo usados.</p>
      </section>
      <Assistente />
      <ListaEntidades entidades={lista} />
    </div>
  );
}
