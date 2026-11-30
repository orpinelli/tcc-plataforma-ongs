import { Cartao } from "@/components/molecules";
import { itensDeContato } from "../contato";
import type { Entidade } from "../modelo";

export function ContatoEntidade({ entidade }: { entidade: Entidade }) {
  const itens = itensDeContato(entidade);
  return (
    <Cartao className="p-6">
      <h2 className="text-lg font-semibold text-tinta">Contato</h2>
      {itens.length === 0 ? (
        <p className="mt-3 text-sm text-suave">Nenhum contato informado.</p>
      ) : (
        <dl className="mt-3 space-y-3 text-sm">
          {itens.map((i) => (
            <div key={i.rotulo}>
              <dt className="text-suave">{i.rotulo}</dt>
              {i.link ? (
                <dd className="mt-0.5">
                  <a href={i.link} {...(i.externo && { target: "_blank", rel: "noopener noreferrer" })} className="font-medium text-tinta hover:underline">
                    {i.texto}
                  </a>
                </dd>
              ) : (
                <dd className="mt-0.5 text-tinta/80">{i.texto}</dd>
              )}
            </div>
          ))}
        </dl>
      )}
    </Cartao>
  );
}
