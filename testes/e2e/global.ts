// Prepara e limpa os dados temporários dos testes (ver dados-teste.ts).
import { apagarDadosTeste, criarDadosTeste } from "./dados-teste";

export default async function preparar() {
  await criarDadosTeste();
  return async () => {
    await apagarDadosTeste();
  };
}
