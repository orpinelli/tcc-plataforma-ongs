import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import GerenciarNecessidades from "./GerenciarNecessidades";

export default async function Necessidades() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: entidade } = await supabase.from("entidades").select("id").eq("dono_id", user.id).maybeSingle();
  if (!entidade) redirect("/painel");

  const { data: necessidades } = await supabase
    .from("necessidades")
    .select("*")
    .eq("entidade_id", entidade.id)
    .order("criado_em", { ascending: false });

  return (
    <div>
      <h1 className="mb-6 text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Necessidades</h1>
      <GerenciarNecessidades entidadeId={entidade.id} necessidades={necessidades ?? []} />
    </div>
  );
}
