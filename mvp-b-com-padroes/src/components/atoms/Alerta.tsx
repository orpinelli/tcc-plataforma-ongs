const tipos = { erro: "bg-red-50 text-red-700", sucesso: "border border-borda bg-white text-tinta" };

export function Alerta({ tipo = "erro", children }: { tipo?: keyof typeof tipos; children: React.ReactNode }) {
  return <p className={`rounded-xl px-3 py-2 text-sm ${tipos[tipo]}`}>{children}</p>;
}
