import { formatarMoeda } from "@/lib/formatadores";
import { tituloSecao } from "./estilos";

export function Transparencia({ totalPrestado, necessidadesAbertas }: { totalPrestado: number; necessidadesAbertas: number }) {
  const indicadores = [
    { rotulo: "Total prestado em contas", valor: formatarMoeda(totalPrestado) },
    { rotulo: "Necessidades abertas", valor: necessidadesAbertas },
  ];
  return (
    <section id="transparencia" className="border-y border-borda bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-2">
        <div>
          <h2 className={tituloSecao}>Transparência em primeiro lugar</h2>
          <p className="mt-4 text-apoio">
            Cada organização publica como usou os recursos recebidos. Assim, quem doa acompanha o resultado, e quem recebe ganha credibilidade.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {indicadores.map((i) => (
            <div key={i.rotulo} className="rounded-2xl border border-borda p-6">
              <p className="text-sm text-suave">{i.rotulo}</p>
              <p className="mt-2 text-2xl font-medium tracking-tight">{i.valor}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
