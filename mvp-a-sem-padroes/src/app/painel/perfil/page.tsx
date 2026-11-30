import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import FormEntidade from "../FormEntidade";

export default async function PerfilEntidade() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");

  const { data: entidade } = await supabase.from("entidades").select("*").eq("dono_id", user.id).maybeSingle();
  if (!entidade) redirect("/painel");

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Dados da entidade</h1>
      <FormEntidade entidade={entidade} />
    </div>
  );
}
