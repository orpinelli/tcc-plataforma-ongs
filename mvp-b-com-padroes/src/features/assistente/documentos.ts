import type { Entidade } from "@/features/entidades/modelo";
import type { Necessidade } from "@/features/necessidades/modelo";
import { obterTipo } from "@/features/necessidades/tipos";
import type { Prestacao } from "@/features/prestacao-contas/modelo";
import { formatarLocal, formatarMoeda, somar } from "@/lib/formatadores";
import type { Documento } from "./modelo";

/** Transforma os dados de uma entidade nos textos que o assistente consulta. */
export function montarDocumentos(e: Entidade, necessidades: Necessidade[], prestacoes: Prestacao[]): Documento[] {
  const local = formatarLocal(e.cidade, e.uf).replace(" - ", "-");
  const documentos: Documento[] = [
    {
      origem: "entidade",
      conteudo: `Entidade: ${e.nome}. Causa: ${e.causa}. Local: ${local}. ${e.descricao} História: ${e.historia} Contato: ${e.emailContato} ${e.telefone}. Página: /${e.slug}.`,
    },
    ...necessidades.map((n): Documento => {
      const { formatar } = obterTipo(n.tipo);
      const situacao = n.status === "aberta" ? "aberta, ainda precisa de ajuda" : "concluída, meta atingida";
      return {
        origem: "necessidade",
        conteudo: `Necessidade da entidade ${e.nome} (${local}): ${n.titulo}. Tipo: ${n.tipo}. ${n.descricao} Meta: ${formatar(n.meta, n.unidade)}. Arrecadado: ${formatar(n.arrecadado, n.unidade)}. Situação: ${situacao}.`,
      };
    }),
  ];
  if (prestacoes.length) {
    const itens = prestacoes.map((p) => `${p.data}: ${p.descricao} (${p.categoria}) ${formatarMoeda(p.valor)}`).join("; ");
    documentos.push({
      origem: "prestacao",
      conteudo: `Prestação de contas da entidade ${e.nome}: total aplicado ${formatarMoeda(somar(prestacoes.map((p) => p.valor)))}. Gastos: ${itens}.`,
    });
  }
  return documentos;
}
