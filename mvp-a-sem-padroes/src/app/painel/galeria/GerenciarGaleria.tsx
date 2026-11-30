"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Foto = { id: string; caminho: string; legenda: string; url: string };

export default function GerenciarGaleria({ entidadeId, fotos }: { entidadeId: string; fotos: Foto[] }) {
  const router = useRouter();
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [legenda, setLegenda] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [chave, setChave] = useState(0);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    if (!arquivo) return setErro("Escolha uma imagem.");
    if (!["image/jpeg", "image/png", "image/webp"].includes(arquivo.type)) return setErro("Use uma imagem JPG, PNG ou WebP.");
    if (arquivo.size > 3 * 1024 * 1024) return setErro("A imagem deve ter no máximo 3 MB.");
    if (legenda.length > 200) return setErro("A legenda deve ter no máximo 200 caracteres.");

    setSalvando(true);
    const supabase = createClient();
    const extensao = arquivo.type === "image/png" ? "png" : arquivo.type === "image/webp" ? "webp" : "jpg";
    const caminho = entidadeId + "/" + crypto.randomUUID() + "." + extensao;
    const envio = await supabase.storage.from("galeria").upload(caminho, arquivo, { contentType: arquivo.type });
    if (envio.error) {
      setSalvando(false);
      return setErro("Erro ao enviar: " + envio.error.message);
    }
    const { error } = await supabase.from("fotos").insert({ entidade_id: entidadeId, caminho: caminho, legenda: legenda.trim() });
    setSalvando(false);
    if (error) {
      await supabase.storage.from("galeria").remove([caminho]);
      return setErro("Erro ao salvar: " + error.message);
    }
    setArquivo(null);
    setLegenda("");
    setChave(chave + 1);
    router.refresh();
  }

  async function excluir(f: Foto) {
    if (!confirm("Excluir esta foto?")) return;
    const supabase = createClient();
    const { error } = await supabase.from("fotos").delete().eq("id", f.id);
    if (error) return setErro("Erro ao excluir: " + error.message);
    await supabase.storage.from("galeria").remove([f.caminho]);
    router.refresh();
  }

  const classeCampo =
    "w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none";

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form onSubmit={enviar} className="space-y-4 rounded-2xl border border-borda bg-white p-6 lg:col-span-1">
        <h2 className="font-semibold text-tinta">Nova foto</h2>
        <div>
          <label htmlFor="arquivo" className="mb-1 block text-sm font-medium text-tinta/80">
            Imagem (JPG, PNG ou WebP, até 3 MB)
          </label>
          <input
            key={chave}
            id="arquivo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setArquivo(e.target.files?.[0] ?? null)}
            className={classeCampo}
          />
        </div>
        <div>
          <label htmlFor="legenda" className="mb-1 block text-sm font-medium text-tinta/80">
            Legenda
          </label>
          <input id="legenda" value={legenda} onChange={(e) => setLegenda(e.target.value)} className={classeCampo} />
        </div>
        {erro && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
        <button
          type="submit"
          disabled={salvando}
          className="w-full rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px disabled:opacity-60"
        >
          {salvando ? "Enviando..." : "Enviar foto"}
        </button>
      </form>

      <div className="lg:col-span-2">
        {fotos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-borda bg-white p-8 text-center text-suave">Nenhuma foto enviada.</div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {fotos.map((f) => (
              <figure key={f.id} className="overflow-hidden rounded-2xl border border-borda bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.url} alt={f.legenda} className="aspect-[4/3] w-full object-cover" />
                <figcaption className="flex items-center justify-between gap-2 p-3 text-xs text-apoio">
                  <span className="truncate">{f.legenda || "Sem legenda"}</span>
                  <button onClick={() => excluir(f)} className="shrink-0 rounded-full border border-red-200 px-3.5 py-1.5 text-sm text-red-700 hover:bg-red-50">
                    Excluir
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
