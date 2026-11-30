"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function BotoesStatus({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [salvando, setSalvando] = useState(false);

  async function alterar(novo: string) {
    setSalvando(true);
    const supabase = createClient();
    const { error } = await supabase.from("entidades").update({ status: novo }).eq("id", id);
    setSalvando(false);
    if (error) {
      alert("Erro ao alterar status: " + error.message);
      return;
    }
    await fetch("/api/assistente/indexar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entidadeId: id }),
    });
    router.refresh();
  }

  return (
    <div className="flex justify-end gap-2">
      {status !== "aprovada" && (
        <button
          disabled={salvando}
          onClick={() => alterar("aprovada")}
          className="rounded-full bg-tinta px-3.5 py-1.5 text-sm font-medium text-white transition hover:-translate-y-px disabled:opacity-60"
        >
          Aprovar
        </button>
      )}
      {status !== "rejeitada" && (
        <button
          disabled={salvando}
          onClick={() => alterar("rejeitada")}
          className="rounded-full border border-red-200 px-3.5 py-1.5 text-sm text-red-700 hover:bg-red-50 disabled:opacity-60"
        >
          Rejeitar
        </button>
      )}
    </div>
  );
}
