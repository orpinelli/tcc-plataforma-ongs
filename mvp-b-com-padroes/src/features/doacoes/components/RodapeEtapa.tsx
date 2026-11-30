import { Botao } from "@/components/atoms";
import { formatarMoeda } from "@/lib/formatadores";

type Props = { aviso: string; valor: number; aoVoltar: () => void; aoConcluir: () => void };

/** Texto de aviso + botões "Voltar" e "Simular pagamento", comuns às etapas de pagamento. */
export function RodapeEtapa({ aviso, valor, aoVoltar, aoConcluir }: Props) {
  return (
    <>
      <p className="mt-4 text-center text-sm text-apoio">
        {aviso} Clique abaixo para simular o pagamento de {formatarMoeda(valor)}.
      </p>
      <div className="mt-6 flex justify-between gap-2">
        <Botao variante="secundario" onClick={aoVoltar}>
          Voltar
        </Botao>
        <Botao onClick={aoConcluir}>Simular pagamento</Botao>
      </div>
    </>
  );
}
