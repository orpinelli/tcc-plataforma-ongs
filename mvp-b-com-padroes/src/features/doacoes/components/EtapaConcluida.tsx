import { Botao } from "@/components/atoms";
import { formatarMoeda } from "@/lib/formatadores";
import { METODOS, type Metodo } from "../modelo";

export function EtapaConcluida({ valor, metodo, aoFechar }: { valor: number; metodo: Metodo; aoFechar: () => void }) {
  return (
    <div className="mt-6 text-center">
      <p className="text-lg font-medium text-tinta">Doação simulada concluída</p>
      <p className="mt-2 text-sm text-apoio">
        Obrigado! Você simulou uma doação de {formatarMoeda(valor)} via {METODOS[metodo].nomeNaFrase}. Nenhum valor foi cobrado.
      </p>
      <Botao onClick={aoFechar} className="mt-6">
        Fechar
      </Botao>
    </div>
  );
}
