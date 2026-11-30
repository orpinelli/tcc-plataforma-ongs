"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Dados = {
  id?: string;
  nome: string;
  slug: string;
  causa: string;
  descricao: string;
  historia: string;
  cidade: string;
  uf: string;
  email_contato: string;
  telefone: string;
  endereco: string;
  latitude: string;
  longitude: string;
  ano_fundacao: string;
  site: string;
};

type EntidadeBanco = Omit<Dados, "latitude" | "longitude" | "ano_fundacao" | "endereco" | "site"> & {
  logo_url?: string;
  endereco?: string;
  latitude?: number | null;
  longitude?: number | null;
  ano_fundacao?: number | null;
  site?: string;
};

const vazio: Dados = {
  nome: "",
  slug: "",
  causa: "",
  descricao: "",
  historia: "",
  cidade: "",
  uf: "",
  email_contato: "",
  telefone: "",
  endereco: "",
  latitude: "",
  longitude: "",
  ano_fundacao: "",
  site: "",
};

export default function FormEntidade({ entidade }: { entidade?: EntidadeBanco }) {
  const router = useRouter();
  const [dados, setDados] = useState<Dados>(
    entidade
      ? {
          ...entidade,
          endereco: entidade.endereco ?? "",
          latitude: entidade.latitude == null ? "" : String(entidade.latitude),
          longitude: entidade.longitude == null ? "" : String(entidade.longitude),
          ano_fundacao: entidade.ano_fundacao == null ? "" : String(entidade.ano_fundacao),
          site: entidade.site ?? "",
        }
      : vazio,
  );
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [logo, setLogo] = useState<File | null>(null);

  function alterar(campo: keyof Dados, valor: string) {
    const novo = { ...dados, [campo]: valor };
    if (campo === "nome" && !entidade) {
      novo.slug = valor
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }
    setDados(novo);
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setSucesso("");
    if (dados.nome.trim().length < 3) return setErro("O nome deve ter pelo menos 3 caracteres.");
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(dados.slug) || dados.slug.length < 3)
      return setErro("O endereço deve ter letras minúsculas, números e hífens.");
    if (["entrar", "cadastrar", "painel", "admin", "sair", "api", "entidades", "novidades", "seguindo"].includes(dados.slug)) return setErro("Este endereço é reservado.");
    if (!dados.causa.trim()) return setErro("Informe a causa da entidade.");
    if (dados.uf && !/^[A-Za-z]{2}$/.test(dados.uf)) return setErro("A UF deve ter 2 letras.");
    if (dados.email_contato && !dados.email_contato.includes("@")) return setErro("E-mail de contato inválido.");
    const latitude = dados.latitude.trim() === "" ? null : Number(dados.latitude.replace(",", "."));
    const longitude = dados.longitude.trim() === "" ? null : Number(dados.longitude.replace(",", "."));
    if (latitude !== null && (isNaN(latitude) || latitude < -90 || latitude > 90)) return setErro("Latitude inválida.");
    if (longitude !== null && (isNaN(longitude) || longitude < -180 || longitude > 180)) return setErro("Longitude inválida.");
    if ((latitude === null) !== (longitude === null)) return setErro("Informe latitude e longitude juntas.");
    const ano = dados.ano_fundacao.trim() === "" ? null : Number(dados.ano_fundacao);
    if (ano !== null && (!Number.isInteger(ano) || ano < 1800 || ano > new Date().getFullYear())) return setErro("Ano de fundação inválido.");
    if (dados.site.trim() && !/^https?:\/\//.test(dados.site.trim())) return setErro("O site deve começar com http:// ou https://.");
    if (logo && !["image/jpeg", "image/png", "image/webp"].includes(logo.type)) return setErro("O logo deve ser uma imagem JPG, PNG ou WebP.");
    if (logo && logo.size > 1024 * 1024) return setErro("O logo deve ter no máximo 1 MB.");

    setSalvando(true);
    const supabase = createClient();
    const registro = {
      nome: dados.nome.trim(),
      slug: dados.slug,
      causa: dados.causa.trim(),
      descricao: dados.descricao.trim(),
      historia: dados.historia.trim(),
      cidade: dados.cidade.trim(),
      uf: dados.uf.toUpperCase(),
      email_contato: dados.email_contato.trim(),
      telefone: dados.telefone.trim(),
      endereco: dados.endereco.trim(),
      latitude: latitude,
      longitude: longitude,
      ano_fundacao: ano,
      site: dados.site.trim(),
    };

    if (logo && entidade?.id) {
      const extensao = logo.type === "image/png" ? "png" : logo.type === "image/webp" ? "webp" : "jpg";
      const caminho = entidade.id + "/logo-" + Date.now() + "." + extensao;
      const envio = await supabase.storage.from("logos").upload(caminho, logo, { contentType: logo.type });
      if (envio.error) {
        setSalvando(false);
        return setErro("Erro ao enviar o logo: " + envio.error.message);
      }
      Object.assign(registro, { logo_url: supabase.storage.from("logos").getPublicUrl(caminho).data.publicUrl });
    }

    let error;
    if (entidade?.id) {
      ({ error } = await supabase.from("entidades").update(registro).eq("id", entidade.id));
    } else {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      ({ error } = await supabase.from("entidades").insert({ ...registro, dono_id: user!.id }));
    }
    setSalvando(false);

    if (error) {
      if (error.code === "23505") return setErro("Este endereço já está em uso. Escolha outro.");
      return setErro("Erro ao salvar: " + error.message);
    }
    setSucesso("Dados salvos com sucesso.");
    await fetch("/api/assistente/indexar", { method: "POST" });
    router.refresh();
  }

  const classeCampo =
    "w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none";

  return (
    <form onSubmit={salvar} className="space-y-4 rounded-2xl border border-borda bg-white p-6">
      {entidade?.id && (
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-tinta text-lg font-semibold text-white">
            {entidade.logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={entidade.logo_url} alt="" className="h-full w-full object-cover" />
            ) : (
              <span aria-hidden>{entidade.nome.split(" ").filter((p) => p.length > 2).slice(0, 2).map((p) => p[0]).join("").toUpperCase()}</span>
            )}
          </span>
          <div className="flex-1">
            <label htmlFor="logo" className="mb-1 block text-sm font-medium text-tinta/80">
              Logo (PNG, JPG ou WebP, até 1 MB)
            </label>
            <input id="logo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setLogo(e.target.files?.[0] ?? null)} className={classeCampo} />
          </div>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className="mb-1 block text-sm font-medium text-tinta/80">
            Nome da entidade
          </label>
          <input id="nome" value={dados.nome} onChange={(e) => alterar("nome", e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="slug" className="mb-1 block text-sm font-medium text-tinta/80">
            Endereço da página (/{dados.slug || "nome"})
          </label>
          <input id="slug" value={dados.slug} onChange={(e) => alterar("slug", e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="causa" className="mb-1 block text-sm font-medium text-tinta/80">
            Causa
          </label>
          <input id="causa" value={dados.causa} onChange={(e) => alterar("causa", e.target.value)} placeholder="Ex.: Idosos, Educação" className={classeCampo} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2">
            <label htmlFor="cidade" className="mb-1 block text-sm font-medium text-tinta/80">
              Cidade
            </label>
            <input id="cidade" value={dados.cidade} onChange={(e) => alterar("cidade", e.target.value)} className={classeCampo} />
          </div>
          <div>
            <label htmlFor="uf" className="mb-1 block text-sm font-medium text-tinta/80">
              UF
            </label>
            <input id="uf" maxLength={2} value={dados.uf} onChange={(e) => alterar("uf", e.target.value)} className={classeCampo} />
          </div>
        </div>
        <div>
          <label htmlFor="email_contato" className="mb-1 block text-sm font-medium text-tinta/80">
            E-mail de contato
          </label>
          <input id="email_contato" value={dados.email_contato} onChange={(e) => alterar("email_contato", e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="telefone" className="mb-1 block text-sm font-medium text-tinta/80">
            Telefone
          </label>
          <input id="telefone" value={dados.telefone} onChange={(e) => alterar("telefone", e.target.value)} className={classeCampo} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="endereco" className="mb-1 block text-sm font-medium text-tinta/80">
            Endereço
          </label>
          <input id="endereco" value={dados.endereco} onChange={(e) => alterar("endereco", e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="latitude" className="mb-1 block text-sm font-medium text-tinta/80">
            Latitude
          </label>
          <input id="latitude" inputMode="decimal" value={dados.latitude} onChange={(e) => alterar("latitude", e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="longitude" className="mb-1 block text-sm font-medium text-tinta/80">
            Longitude
          </label>
          <input id="longitude" inputMode="decimal" value={dados.longitude} onChange={(e) => alterar("longitude", e.target.value)} className={classeCampo} />
        </div>
        <p className="text-xs text-suave sm:col-span-2">Dica: no Google Maps, clique com o botão direito no local para copiar as coordenadas.</p>
        <div>
          <label htmlFor="ano_fundacao" className="mb-1 block text-sm font-medium text-tinta/80">
            Ano de fundação
          </label>
          <input id="ano_fundacao" inputMode="numeric" value={dados.ano_fundacao} onChange={(e) => alterar("ano_fundacao", e.target.value)} className={classeCampo} />
        </div>
        <div>
          <label htmlFor="site" className="mb-1 block text-sm font-medium text-tinta/80">
            Site
          </label>
          <input id="site" value={dados.site} onChange={(e) => alterar("site", e.target.value)} placeholder="https://" className={classeCampo} />
        </div>
      </div>
      <div>
        <label htmlFor="descricao" className="mb-1 block text-sm font-medium text-tinta/80">
          Descrição curta
        </label>
        <textarea id="descricao" rows={2} value={dados.descricao} onChange={(e) => alterar("descricao", e.target.value)} className={classeCampo} />
      </div>
      <div>
        <label htmlFor="historia" className="mb-1 block text-sm font-medium text-tinta/80">
          História
        </label>
        <textarea id="historia" rows={5} value={dados.historia} onChange={(e) => alterar("historia", e.target.value)} className={classeCampo} />
      </div>
      {erro && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
      {sucesso && <p className="rounded-xl border border-borda bg-white px-3 py-2 text-sm text-tinta">{sucesso}</p>}
      <button
        type="submit"
        disabled={salvando}
        className="rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px disabled:opacity-60"
      >
        {salvando ? "Salvando..." : entidade ? "Salvar alterações" : "Enviar cadastro"}
      </button>
    </form>
  );
}
