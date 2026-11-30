export const coresSelo = {
  verde: "bg-emerald-100 text-emerald-800",
  amarelo: "bg-amber-100 text-amber-800",
  vermelho: "bg-red-100 text-red-800",
  azul: "bg-sky-100 text-sky-800",
  roxo: "bg-violet-100 text-violet-800",
};

export type CorSelo = keyof typeof coresSelo;

export function Selo({ cor = "verde", children }: { cor?: CorSelo; children: React.ReactNode }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${coresSelo[cor]}`}>{children}</span>;
}
