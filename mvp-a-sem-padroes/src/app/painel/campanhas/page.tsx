import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import GerenciarCampanhas from "./GerenciarCampanhas";

export default async function Campanhas() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: entidade } = await supabase.from("entidades").select("id").eq("dono_id", user.id).maybeSingle();
  if (!entidade) redirect("/painel");

  const { data: campanhas } = await supabase
    .from("campanhas")
    .select("*")
    .eq("entidade_id", entidade.id)
    .order("termina_em", { ascending: false });

  return (
    <div>
      <h1 className="mb-6 text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Campanhas</h1>
      <GerenciarCampanhas entidadeId={entidade.id} campanhas={campanhas ?? []} hoje={new Date().toISOString().slice(0, 10)} />
    </div>
  );
}
