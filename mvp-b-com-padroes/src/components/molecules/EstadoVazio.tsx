export function EstadoVazio({ mensagem }: { mensagem: string }) {
  return <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">{mensagem}</div>;
}
