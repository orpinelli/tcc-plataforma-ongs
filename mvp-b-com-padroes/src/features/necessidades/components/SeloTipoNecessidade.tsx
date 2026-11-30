import { Selo } from "@/components/atoms";
import { obterTipo, type TipoNecessidade } from "../tipos";

export function SeloTipoNecessidade({ tipo }: { tipo: TipoNecessidade }) {
  const { rotulo, cor } = obterTipo(tipo);
  return <Selo cor={cor}>{rotulo}</Selo>;
}
