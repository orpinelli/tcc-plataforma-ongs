import { Rotulo } from "../atoms";

type Props = { id: string; rotulo: string; erros?: string[]; children: React.ReactNode; className?: string };

/** Rótulo + campo + mensagens de erro de validação. */
export function CampoFormulario({ id, rotulo, erros, children, className }: Props) {
  return (
    <div className={className}>
      <Rotulo htmlFor={id}>{rotulo}</Rotulo>
      {children}
      {erros?.map((erro) => (
        <p key={erro} className="mt-1 text-xs text-red-600">
          {erro}
        </p>
      ))}
    </div>
  );
}
