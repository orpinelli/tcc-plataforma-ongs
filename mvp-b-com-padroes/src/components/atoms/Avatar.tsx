import { iniciais } from "@/lib/texto";

const tamanhos = { p: "h-12 w-12 text-sm", g: "h-16 w-16 text-lg" };

/** Logo redondo; sem imagem, mostra as iniciais do nome. */
export function Avatar({ imagem, nome, tamanho = "p" }: { imagem?: string; nome: string; tamanho?: keyof typeof tamanhos }) {
  return (
    <span className={`flex ${tamanhos[tamanho]} shrink-0 items-center justify-center overflow-hidden rounded-full bg-tinta font-semibold text-white`}>
      {imagem ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imagem} alt="" className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden>{iniciais(nome)}</span>
      )}
    </span>
  );
}
