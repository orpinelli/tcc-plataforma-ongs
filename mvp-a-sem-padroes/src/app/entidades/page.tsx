import { createClient } from "@/lib/supabase/server";
import Assistente from "../Assistente";
import ListaEntidades from "../ListaEntidades";

export default async function Entidades() {
  const supabase = await createClient();
  const { data: entidades, error } = await supabase
    .from("entidades")
    .select("id, slug, nome, causa, descricao, cidade, uf, logo_url, latitude, longitude, necessidades(id, status)")
    .eq("status", "aprovada")
    .order("nome");

  if (error) {
    return <p className="mx-auto mt-28 max-w-6xl rounded-2xl bg-red-50 p-4 text-red-700">Erro ao carregar entidades: {error.message}</p>;
  }

  const lista = (entidades ?? []).map((e) => ({
    id: e.id,
    slug: e.slug,
    nome: e.nome,
    causa: e.causa,
    descricao: e.descricao,
    cidade: e.cidade,
    uf: e.uf,
    logo_url: e.logo_url,
    latitude: e.latitude,
    longitude: e.longitude,
    necessidadesAbertas: (e.necessidades ?? []).filter((n: { status: string }) => n.status === "aberta").length,
  }));

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-20">
      <section className="mb-10">
        <h1 className="text-[clamp(32px,3vw,52px)] font-medium tracking-[-0.03em] text-tinta">Encontre uma causa para apoiar</h1>
        <p className="mt-2 text-apoio">Veja o que cada entidade precisa e como os recursos recebidos estão sendo usados.</p>
      </section>
      <Assistente />
      <ListaEntidades entidades={lista} />
    </div>
  );
}
