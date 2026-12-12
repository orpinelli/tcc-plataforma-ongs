import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function Novidades() {
  const supabase = await createClient();
  const { data: novidades } = await supabase
    .from("novidades")
    .select("id, titulo, texto, criado_em, entidades(nome, slug)")
    .order("criado_em", { ascending: false })
    .limit(30);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-20">
      <section className="mb-10">
        <h1 className="text-[clamp(32px,3vw,52px)] font-medium tracking-[-0.03em] text-tinta">Mural de novidades</h1>
        <p className="mt-2 text-apoio">O que as ONGs e os clubes de serviço têm feito, em ordem de publicação.</p>
      </section>
      {!novidades || novidades.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-borda bg-white p-8 text-center text-suave">Nenhuma novidade publicada ainda.</div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-4">
          {novidades.map((n) => {
            const entidade = n.entidades as unknown as { nome: string; slug: string } | null;
            return (
              <article key={n.id} className="rounded-2xl border border-borda bg-white p-5">
                <p className="text-xs text-suave">
                  {new Date(n.criado_em).toLocaleDateString("pt-BR")}
                  {entidade && (
                    <>
                      {" · "}
                      <Link href={"/" + entidade.slug} className="font-medium text-tinta hover:underline">
                        {entidade.nome}
                      </Link>
                    </>
                  )}
                </p>
                <h3 className="mt-2 font-semibold text-tinta">{n.titulo}</h3>
                <p className="mt-2 whitespace-pre-line text-sm text-apoio">{n.texto}</p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
