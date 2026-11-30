import { Titulo } from "@/components/atoms";
import { urlsDoMapa } from "../contato";

export function MapaEntidade({ nome, latitude, longitude }: { nome: string; latitude: number; longitude: number }) {
  const urls = urlsDoMapa(latitude, longitude);
  return (
    <section>
      <Titulo nivel={2} className="mb-4">
        Onde estamos
      </Titulo>
      <div className="overflow-hidden rounded-2xl border border-borda bg-white">
        <iframe title={`Mapa: ${nome}`} src={urls.incorporado} className="h-80 w-full" loading="lazy" />
      </div>
      <a href={urls.ampliado} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-apoio hover:text-black hover:underline">
        Ver mapa ampliado
      </a>
    </section>
  );
}
