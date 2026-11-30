import { CartaoIndicador, GradeIndicadores } from "@/components/molecules";
import { ModeloPagina } from "@/components/templates";
import { exigirAdmin } from "@/features/auth/sessao";
import type { StatusEntidade } from "@/features/entidades/modelo";
import { repositorioEntidades } from "@/features/entidades/repositorio";
import { createClient } from "@/lib/supabase/server";
import { TabelaEntidadesAdmin } from "../components/TabelaEntidadesAdmin";

const RESUMO: Record<StatusEntidade, string> = { pendente: "Pendentes", aprovada: "Aprovadas", rejeitada: "Rejeitadas" };

export async function PainelAdminContainer() {
  await exigirAdmin();
  const entidades = await repositorioEntidades(await createClient()).listarTodas();

  return (
    <ModeloPagina titulo="Administração" subtitulo="Aprove ou rejeite os cadastros de entidades.">
      <GradeIndicadores>
        {Object.entries(RESUMO).map(([status, rotulo]) => (
          <CartaoIndicador key={status} rotulo={rotulo} valor={entidades.filter((e) => e.status === status).length} />
        ))}
      </GradeIndicadores>
      <div className="mt-6">
        <TabelaEntidadesAdmin entidades={entidades} />
      </div>
    </ModeloPagina>
  );
}
