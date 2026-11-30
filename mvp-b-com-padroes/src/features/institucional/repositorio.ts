import type { SupabaseClient } from "@supabase/supabase-js";
import { somar } from "@/lib/formatadores";
import type { EstatisticasPublicas } from "./modelo";

type Linha = {
  id: string;
  slug: string;
  nome: string;
  causa: string;
  descricao: string;
  cidade: string;
  uf: string;
  logo_url: string;
  latitude: number | null;
  longitude: number | null;
  necessidades: { status: string }[];
  prestacoes_contas: { valor: number }[];
};

const QTD_DESTAQUES = 3;

/** Repository: estatísticas públicas calculadas a partir das entidades aprovadas. */
export function repositorioInstitucional(db: SupabaseClient) {
  return {
    async estatisticas(): Promise<EstatisticasPublicas> {
      const { data } = await db
        .from("entidades")
        .select("id, slug, nome, causa, descricao, cidade, uf, logo_url, latitude, longitude, necessidades(status), prestacoes_contas(valor)")
        .eq("status", "aprovada")
        .order("nome");
      const linhas = (data ?? []) as Linha[];
      const abertas = (l: Linha) => l.necessidades.filter((n) => n.status === "aberta").length;

      const causas = new Map<string, number>();
      for (const l of linhas) causas.set(l.causa, (causas.get(l.causa) ?? 0) + 1);

      return {
        ongsAprovadas: linhas.length,
        necessidadesAbertas: somar(linhas.map(abertas)),
        totalPrestado: somar(linhas.flatMap((l) => l.prestacoes_contas.map((p) => Number(p.valor)))),
        causas: [...causas].map(([causa, quantidade]) => ({ causa, quantidade })),
        destaques: linhas.slice(0, QTD_DESTAQUES).map((l) => ({
          id: l.id,
          slug: l.slug,
          nome: l.nome,
          causa: l.causa,
          descricao: l.descricao,
          cidade: l.cidade,
          uf: l.uf,
          logoUrl: l.logo_url ?? "",
          latitude: l.latitude ?? null,
          longitude: l.longitude ?? null,
          necessidadesAbertas: abertas(l),
        })),
      };
    },
  };
}
