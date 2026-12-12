import { Cartao } from "@/components/molecules";
import { tituloSecao } from "./estilos";

const PASSOS = [
  { titulo: "A organização se cadastra", texto: "Conta sua história, informa onde fica e é aprovada pela administração." },
  { titulo: "Divulga o que precisa", texto: "Dinheiro ou itens específicos, com meta e quanto já foi arrecadado." },
  { titulo: "Presta contas", texto: "Cada gasto fica público: data, descrição, categoria e valor." },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className={`text-center ${tituloSecao}`}>Como funciona</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PASSOS.map((passo, i) => (
          <Cartao key={passo.titulo} className="p-6">
            <p className="text-sm text-suave">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 font-medium">{passo.titulo}</h3>
            <p className="mt-2 text-sm text-apoio">{passo.texto}</p>
          </Cartao>
        ))}
      </div>
    </section>
  );
}
