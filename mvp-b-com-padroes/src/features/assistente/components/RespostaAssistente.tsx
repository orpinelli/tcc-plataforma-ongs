import Link from "next/link";
import type { Fonte } from "../modelo";

export function RespostaAssistente({ resposta, fontes }: { resposta: string; fontes: Fonte[] }) {
  return (
    <div className="mt-4 rounded-2xl bg-white p-4 text-sm text-tinta">
      <p className="whitespace-pre-line">{resposta}</p>
      {fontes.length > 0 && (
        <p className="mt-3 text-xs text-suave">
          Fontes:{" "}
          {fontes.map((f, i) => (
            <span key={f.slug}>
              {i > 0 && ", "}
              <Link href={`/${f.slug}`} className="font-medium text-tinta hover:underline">
                {f.nome}
              </Link>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
