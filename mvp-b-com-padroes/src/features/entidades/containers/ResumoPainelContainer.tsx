import Link from "next/link";
import { redirect } from "next/navigation";
import { CartaoIndicador, GradeIndicadores } from "@/components/molecules";
import { ModeloPagina } from "@/components/templates";
import { exigirUsuario } from "@/features/auth/sessao";
import { repositorioNecessidades } from "@/features/necessidades/repositorio";
import { repositorioPrestacoes } from "@/features/prestacao-contas/repositorio";
import { createClient } from "@/lib/supabase/server";
import { formatarMoeda, somar } from "@/lib/formatadores";
import { FormEntidade } from "../components/FormEntidade";
import { SeloStatusEntidade } from "../components/SeloStatusEntidade";
import { repositorioEntidades } from "../repositorio";

export async function ResumoPainelContainer() {
  const usuario = await exigirUsuario();
  const db = await createClient();
  const entidade = await repositorioEntidades(db).buscarDoDono(usuario.id);

  if (!entidade) {
    if (usuario.papel === "admin") redirect("/admin");
    return (
      <ModeloPagina titulo="Cadastre sua entidade" subtitulo="Após o envio, a administração analisa e aprova o cadastro." estreito>
        <FormEntidade />
      </ModeloPagina>
    );
  }

  const [necessidades, prestacoes] = await Promise.all([
    repositorioNecessidades(db).listarDaEntidade(entidade.id),
    repositorioPrestacoes(db).listarDaEntidade(entidade.id),
  ]);
  const aprovada = entidade.status === "aprovada";

  return (
    <ModeloPagina
      titulo={entidade.nome}
      extra={<SeloStatusEntidade status={entidade.status} visao="dono" />}
      subtitulo={
        aprovada ? (
          <>
            Página pública:{" "}
            <Link href={`/${entidade.slug}`} className="font-medium text-emerald-700 hover:underline">
              /{entidade.slug}
            </Link>
          </>
        ) : (
          "A página pública fica visível após a aprovação."
        )
      }
    >
      <GradeIndicadores>
        <CartaoIndicador rotulo="Necessidades abertas" valor={necessidades.filter((n) => n.status === "aberta").length} />
        <CartaoIndicador rotulo="Necessidades cadastradas" valor={necessidades.length} />
        <CartaoIndicador rotulo="Total prestado em contas" valor={formatarMoeda(somar(prestacoes.map((p) => p.valor)))} />
      </GradeIndicadores>
    </ModeloPagina>
  );
}
