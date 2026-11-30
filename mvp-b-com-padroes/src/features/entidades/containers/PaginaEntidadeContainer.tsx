import { notFound } from "next/navigation";
import { Titulo } from "@/components/atoms";
import { createClient } from "@/lib/supabase/server";
import { ListaNecessidades } from "@/features/necessidades/components/ListaNecessidades";
import { repositorioNecessidades } from "@/features/necessidades/repositorio";
import { TabelaPrestacoes } from "@/features/prestacao-contas/components/TabelaPrestacoes";
import { repositorioPrestacoes } from "@/features/prestacao-contas/repositorio";
import { CabecalhoEntidade } from "../components/CabecalhoEntidade";
import { repositorioEntidades } from "../repositorio";

/** Página pública da entidade: compõe três features (entidade, necessidades e prestação de contas). */
export async function PaginaEntidadeContainer({ slug }: { slug: string }) {
  const db = await createClient();
  const entidade = await repositorioEntidades(db).buscarPublica(slug);
  if (!entidade) notFound();

  const [necessidades, prestacoes] = await Promise.all([
    repositorioNecessidades(db).listarDaEntidade(entidade.id),
    repositorioPrestacoes(db).listarDaEntidade(entidade.id),
  ]);

  return (
    <div className="space-y-8">
      <CabecalhoEntidade entidade={entidade} />
      <section>
        <Titulo nivel={2} className="mb-4">
          O que precisamos
        </Titulo>
        <ListaNecessidades necessidades={necessidades} />
      </section>
      <section>
        <Titulo nivel={2} className="mb-1">
          Prestação de contas
        </Titulo>
        <TabelaPrestacoes prestacoes={prestacoes} mensagemVazia="Nenhum gasto registrado ainda." />
      </section>
    </div>
  );
}
