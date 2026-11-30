import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import GerenciarGaleria from "./GerenciarGaleria";

export default async function GaleriaPainel() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: entidade } = await supabase.from("entidades").select("id").eq("dono_id", user.id).maybeSingle();
  if (!entidade) redirect("/painel");

  const { data: fotos } = await supabase.from("fotos").select("*").eq("entidade_id", entidade.id).order("criado_em", { ascending: false });

  const lista = (fotos ?? []).map((f) => ({
    id: f.id,
    caminho: f.caminho,
    legenda: f.legenda,
    url: supabase.storage.from("galeria").getPublicUrl(f.caminho).data.publicUrl,
  }));

  return (
    <div>
      <h1 className="mb-6 text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Galeria</h1>
      <GerenciarGaleria entidadeId={entidade.id} fotos={lista} />
    </div>
  );
}
