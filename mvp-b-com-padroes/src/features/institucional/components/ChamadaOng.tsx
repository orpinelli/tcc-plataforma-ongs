import Link from "next/link";
import { botaoPilula, tituloSecao } from "./estilos";

export function ChamadaOng() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 text-center">
      <h2 className={tituloSecao}>Você representa uma ONG ou um clube de serviço?</h2>
      <p className="mx-auto mt-3 max-w-md text-apoio">Cadastre sua entidade, divulgue o que precisa e mostre o impacto de cada doação.</p>
      <Link href="/cadastrar" className={`mt-8 ${botaoPilula}`}>
        Cadastrar minha organização
      </Link>
    </section>
  );
}
