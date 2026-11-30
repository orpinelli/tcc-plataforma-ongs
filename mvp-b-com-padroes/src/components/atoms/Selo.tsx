export const coresSelo = {
  verde: "bg-tinta text-white",
  amarelo: "border border-dashed border-suave bg-white text-apoio",
  vermelho: "border border-red-200 bg-white text-red-700",
  azul: "border border-borda bg-white text-tinta",
  roxo: "border border-borda bg-fundo text-apoio",
};

export type CorSelo = keyof typeof coresSelo;

export function Selo({ cor = "verde", children }: { cor?: CorSelo; children: React.ReactNode }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${coresSelo[cor]}`}>{children}</span>;
}
