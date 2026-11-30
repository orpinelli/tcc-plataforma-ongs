"use client";

export default function Erro({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto mt-36 mb-20 max-w-xl rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
      <p className="font-medium">Não foi possível carregar esta página.</p>
      <p className="mt-1 text-sm">Verifique se o Supabase está rodando e tente novamente.</p>
      <button onClick={reset} className="mt-4 rounded-full border border-red-300 px-3 py-1.5 text-sm hover:bg-red-100">
        Tentar novamente
      </button>
    </div>
  );
}
