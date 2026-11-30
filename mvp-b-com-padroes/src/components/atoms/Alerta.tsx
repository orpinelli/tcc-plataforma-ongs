const tipos = { erro: "bg-red-50 text-red-700", sucesso: "bg-emerald-50 text-emerald-700" };

export function Alerta({ tipo = "erro", children }: { tipo?: keyof typeof tipos; children: React.ReactNode }) {
  return <p className={`rounded-md px-3 py-2 text-sm ${tipos[tipo]}`}>{children}</p>;
}
