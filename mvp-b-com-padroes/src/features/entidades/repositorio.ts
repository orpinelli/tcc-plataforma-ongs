import type { SupabaseClient } from "@supabase/supabase-js";
import type { DadosEntidade } from "./schemas";
import type { Entidade, EntidadeResumo, StatusEntidade } from "./modelo";

type Linha = Record<string, string> & { latitude: number | null; longitude: number | null; ano_fundacao: number | null };

/** Converte a linha do banco (snake_case) para o modelo da aplicação. */
const paraEntidade = (l: Linha): Entidade => ({
  id: l.id,
  donoId: l.dono_id,
  slug: l.slug,
  nome: l.nome,
  causa: l.causa,
  descricao: l.descricao,
  historia: l.historia,
  cidade: l.cidade,
  uf: l.uf,
  emailContato: l.email_contato,
  telefone: l.telefone,
  endereco: l.endereco ?? "",
  latitude: l.latitude,
  longitude: l.longitude,
  anoFundacao: l.ano_fundacao,
  site: l.site ?? "",
  logoUrl: l.logo_url ?? "",
  status: l.status as StatusEntidade,
});

const paraLinha = (d: DadosEntidade) => ({
  nome: d.nome,
  slug: d.slug,
  causa: d.causa,
  descricao: d.descricao,
  historia: d.historia,
  cidade: d.cidade,
  uf: d.uf,
  email_contato: d.emailContato,
  telefone: d.telefone,
  endereco: d.endereco,
  latitude: d.latitude,
  longitude: d.longitude,
  ano_fundacao: d.anoFundacao,
  site: d.site,
});

/**
 * Repository: único ponto do código que conhece as tabelas de entidades.
 * Os componentes não acessam o Supabase diretamente.
 */
export function repositorioEntidades(db: SupabaseClient) {
  return {
    /** Envia o logo para o Storage e grava o endereço público na entidade. */
    async definirLogo(entidadeId: string, arquivo: File) {
      const extensao = { "image/png": "png", "image/webp": "webp" }[arquivo.type] ?? "jpg";
      const caminho = `${entidadeId}/logo-${Date.now()}.${extensao}`;
      const balde = db.storage.from("logos");
      const envio = await balde.upload(caminho, arquivo, { contentType: arquivo.type });
      if (envio.error) return { error: { message: envio.error.message } };
      return db.from("entidades").update({ logo_url: balde.getPublicUrl(caminho).data.publicUrl }).eq("id", entidadeId);
    },

    async listarAprovadas(): Promise<EntidadeResumo[]> {
      const { data, error } = await db
        .from("entidades")
        .select("id, slug, nome, causa, descricao, cidade, uf, logo_url, latitude, longitude, necessidades(status)")
        .eq("status", "aprovada")
        .order("nome");
      if (error) throw error;
      return data.map((e) => ({
        id: e.id,
        slug: e.slug,
        nome: e.nome,
        causa: e.causa,
        descricao: e.descricao,
        cidade: e.cidade,
        uf: e.uf,
        logoUrl: e.logo_url ?? "",
        latitude: e.latitude ?? null,
        longitude: e.longitude ?? null,
        necessidadesAbertas: e.necessidades.filter((n: { status: string }) => n.status === "aberta").length,
      }));
    },

    async buscarPublica(slug: string) {
      const { data } = await db.from("entidades").select("*").eq("slug", slug).eq("status", "aprovada").maybeSingle();
      return data ? paraEntidade(data) : null;
    },

    async buscarPorId(id: string) {
      const { data } = await db.from("entidades").select("*").eq("id", id).maybeSingle();
      return data ? paraEntidade(data) : null;
    },

    async buscarDoDono(donoId: string) {
      const { data } = await db.from("entidades").select("*").eq("dono_id", donoId).maybeSingle();
      return data ? paraEntidade(data) : null;
    },

    async listarTodas() {
      const { data, error } = await db.from("entidades").select("*").order("criado_em", { ascending: false });
      if (error) throw error;
      return data.map(paraEntidade);
    },

    criar: (donoId: string, dados: DadosEntidade) => db.from("entidades").insert({ ...paraLinha(dados), dono_id: donoId }),
    atualizar: (id: string, dados: DadosEntidade) => db.from("entidades").update(paraLinha(dados)).eq("id", id),
    alterarStatus: (id: string, status: StatusEntidade) => db.from("entidades").update({ status }).eq("id", id),
  };
}
