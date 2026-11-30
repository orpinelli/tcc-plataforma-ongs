"use client";

type Props = { titulo: string; subtitulo?: string; aoFechar: () => void; children: React.ReactNode };

/** Janela sobreposta reutilizável: fecha no "×" ou ao clicar fora. */
export function Modal({ titulo, subtitulo, aoFechar, children }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4" onClick={aoFechar}>
      <div role="dialog" aria-modal="true" aria-label={titulo} className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-medium tracking-tight text-tinta">{titulo}</h2>
            {subtitulo && <p className="mt-1 text-xs text-suave">{subtitulo}</p>}
          </div>
          <button onClick={aoFechar} aria-label="Fechar" className="rounded-full px-2 text-xl leading-none text-apoio hover:text-black">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
