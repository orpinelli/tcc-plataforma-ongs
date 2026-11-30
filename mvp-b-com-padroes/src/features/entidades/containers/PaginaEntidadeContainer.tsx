import { notFound } from "next/navigation";
import { Titulo } from "@/components/atoms";
import { ModeloConteudo } from "@/components/templates";
import { createClient } from "@/lib/supabase/server";
import { ListaCampanhas } from "@/features/campanhas/components/ListaCampanhas";
import { repositorioCampanhas } from "@/features/campanhas/repositorio";
import { ListaNovidades } from "@/features/novidades/components/ListaNovidades";
import { repositorioNovidades } from "@/features/novidades/repositorio";
import { BotaoSeguir } from "@/features/seguir/components/BotaoSeguir";
import { Galeria } from "@/features/galeria/components/Galeria";
import { repositorioGaleria } from "@/features/galeria/repositorio";
import { BotaoDoar } from "@/features/doacoes/components/BotaoDoar";
import { ListaNecessidades } from "@/features/necessidades/components/ListaNecessidades";
import { repositorioNecessidades } from "@/features/necessidades/repositorio";
import { GraficosTransparencia } from "@/features/prestacao-contas/components/GraficosTransparencia";
import { TabelaPrestacoes } from "@/features/prestacao-contas/components/TabelaPrestacoes";
import { repositorioPrestacoes } from "@/features/prestacao-contas/repositorio";
import { CabecalhoEntidade } from "../components/CabecalhoEntidade";
import { ContatoEntidade } from "../components/ContatoEntidade";
import { MapaEntidade } from "../components/MapaEntidade";
import { SobreEntidade } from "../components/SobreEntidade";
import { repositorioEntidades } from "../repositorio";

/** Página pública da entidade: compõe três features (entidade, necessidades e prestação de contas). */
export async function PaginaEntidadeContainer({ slug }: { slug: string }) {
  const db = await createClient();
  const entidade = await repositorioEntidades(db).buscarPublica(slug);
  if (!entidade) notFound();

  const [necessidades, prestacoes, campanhas, novidades, fotos] = await Promise.all([
    repositorioNecessidades(db).listarDaEntidade(entidade.id),
    repositorioPrestacoes(db).listarDaEntidade(entidade.id),
    repositorioCampanhas(db).listarDaEntidade(entidade.id),
    repositorioNovidades(db).listarDaEntidade(entidade.id),
    repositorioGaleria(db).listarDaEntidade(entidade.id),
  ]);

  return (
    <ModeloConteudo className="space-y-10">
      <CabecalhoEntidade
        entidade={entidade}
        acao={<BotaoSeguir ong={{ slug: entidade.slug, nome: entidade.nome, causa: entidade.causa, cidade: entidade.cidade, uf: entidade.uf }} />}
      />
      <section className="grid gap-4 md:grid-cols-3">
        <SobreEntidade entidade={entidade} />
        <ContatoEntidade entidade={entidade} />
      </section>
      {entidade.latitude !== null && entidade.longitude !== null && (
        <MapaEntidade nome={entidade.nome} latitude={entidade.latitude} longitude={entidade.longitude} />
      )}
      {fotos.length > 0 && (
        <section>
          <Titulo nivel={2} className="mb-4">
            Galeria
          </Titulo>
          <Galeria fotos={fotos} />
        </section>
      )}
      {campanhas.length > 0 && (
        <section>
          <Titulo nivel={2} className="mb-4">
            Campanhas
          </Titulo>
          <ListaCampanhas campanhas={campanhas} />
        </section>
      )}
      <section>
        <Titulo nivel={2} className="mb-4">
          O que precisamos
        </Titulo>
        <ListaNecessidades
          necessidades={necessidades}
          acao={(n) => n.status === "aberta" && <BotaoDoar necessidadeId={n.id} titulo={n.titulo} />}
        />
      </section>
      {novidades.length > 0 && (
        <section>
          <Titulo nivel={2} className="mb-4">
            Novidades
          </Titulo>
          <ListaNovidades novidades={novidades} />
        </section>
      )}
      <section>
        <Titulo nivel={2} className="mb-1">
          Prestação de contas
        </Titulo>
        <GraficosTransparencia prestacoes={prestacoes} />
        <TabelaPrestacoes prestacoes={prestacoes} mensagemVazia="Nenhum gasto registrado ainda." />
      </section>
    </ModeloConteudo>
  );
}
