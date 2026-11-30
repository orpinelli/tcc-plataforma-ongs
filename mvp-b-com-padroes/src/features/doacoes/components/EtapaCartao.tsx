import { Campo } from "@/components/atoms";
import { CampoFormulario } from "@/components/molecules";
import { RodapeEtapa } from "./RodapeEtapa";

/** Campos sempre desabilitados: a simulação nunca coleta dados de cartão. */
const CAMPOS = [
  { id: "cartao-numero", rotulo: "Número do cartão", exemplo: "•••• •••• •••• ••••" },
  { id: "cartao-nome", rotulo: "Nome impresso", exemplo: "Bloqueado na simulação" },
  { id: "cartao-validade", rotulo: "Validade", exemplo: "MM/AA" },
  { id: "cartao-cvv", rotulo: "CVV", exemplo: "•••" },
];

function CampoBloqueado({ id, rotulo, exemplo }: (typeof CAMPOS)[number]) {
  return (
    <CampoFormulario id={id} rotulo={rotulo}>
      <Campo id={id} disabled placeholder={exemplo} />
    </CampoFormulario>
  );
}

export function EtapaCartao(props: { valor: number; aoVoltar: () => void; aoConcluir: () => void }) {
  const [numero, nome, ...linhaFinal] = CAMPOS;
  return (
    <div className="mt-6">
      <div className="space-y-3">
        <CampoBloqueado {...numero} />
        <CampoBloqueado {...nome} />
        <div className="grid grid-cols-2 gap-3">
          {linhaFinal.map((c) => (
            <CampoBloqueado key={c.id} {...c} />
          ))}
        </div>
      </div>
      <RodapeEtapa aviso="Os campos estão bloqueados: nenhum dado de cartão é coletado." {...props} />
    </div>
  );
}
