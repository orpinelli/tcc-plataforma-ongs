import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import GerenciarPrestacoes from "./GerenciarPrestacoes";

export default async function PrestacaoContas() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: entidade } = await supabase.from("entidades").select("id").eq("dono_id", user.id).maybeSingle();
  if (!entidade) redirect("/painel");

  const { data: prestacoes } = await supabase
    .from("prestacoes_contas")
    .select("*")
    .eq("entidade_id", entidade.id)
    .order("data", { ascending: false });

  return (
    <div>
      <h1 className="mb-6 text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Prestação de contas</h1>
      <GerenciarPrestacoes entidadeId={entidade.id} prestacoes={prestacoes ?? []} />
    </div>
  );
}
