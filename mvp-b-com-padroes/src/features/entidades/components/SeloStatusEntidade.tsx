import { Selo } from "@/components/atoms";
import { STATUS_ENTIDADE, type StatusEntidade } from "../modelo";

export function SeloStatusEntidade({ status, visao = "admin" }: { status: StatusEntidade; visao?: "admin" | "dono" }) {
  const config = STATUS_ENTIDADE[status];
  return <Selo cor={config.cor}>{visao === "dono" ? config.rotuloDono : config.rotulo}</Selo>;
}
