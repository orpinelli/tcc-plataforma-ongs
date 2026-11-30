import type { CorSelo } from "@/components/atoms";
import { formatarMoeda, formatarNumero } from "@/lib/formatadores";

/**
 * Strategy: cada tipo de necessidade define o próprio comportamento
 * (rótulos, cor, campos do formulário e formatação). Para criar um tipo novo, basta adicionar
 * uma entrada neste objeto; telas, formulário e validação se adaptam sozinhos.
 */
export type DefinicaoTipo = {
  rotulo: string;
  cor: CorSelo;
  rotuloMeta: string;
  exigeUnidade: boolean;
  formatar: (valor: number, unidade: string) => string;
  descrever: (arrecadado: number, meta: number, unidade: string) => string;
};

export const TIPOS_NECESSIDADE = {
  dinheiro: {
    rotulo: "Dinheiro",
    cor: "azul",
    rotuloMeta: "Meta (R$)",
    exigeUnidade: false,
    formatar: (valor) => formatarMoeda(valor),
    descrever: (arrecadado, meta) => `${formatarMoeda(arrecadado)} de ${formatarMoeda(meta)}`,
  },
  item: {
    rotulo: "Item",
    cor: "roxo",
    rotuloMeta: "Quantidade necessária",
    exigeUnidade: true,
    formatar: (valor, unidade) => `${formatarNumero(valor)} ${unidade}`,
    descrever: (arrecadado, meta, unidade) => `${formatarNumero(arrecadado)} de ${formatarNumero(meta)} ${unidade}`,
  },
  voluntariado: {
    rotulo: "Voluntariado",
    cor: "amarelo",
    rotuloMeta: "Pessoas necessárias",
    exigeUnidade: false,
    formatar: (valor) => `${formatarNumero(valor)} voluntários`,
    descrever: (arrecadado, meta) => `${formatarNumero(arrecadado)} de ${formatarNumero(meta)} voluntários`,
  },
} satisfies Record<string, DefinicaoTipo>;

export type TipoNecessidade = keyof typeof TIPOS_NECESSIDADE;

export const CHAVES_TIPOS = Object.keys(TIPOS_NECESSIDADE) as [TipoNecessidade, ...TipoNecessidade[]];

export const obterTipo = (tipo: TipoNecessidade): DefinicaoTipo => TIPOS_NECESSIDADE[tipo];

/** Texto "arrecadado de meta" usando a estratégia do tipo. */
export function descreverProgresso(n: { tipo: TipoNecessidade; arrecadado: number; meta: number; unidade: string }) {
  return obterTipo(n.tipo).descrever(n.arrecadado, n.meta, n.unidade);
}
