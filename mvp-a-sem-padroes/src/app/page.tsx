import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import MaosPontilhadas from "./MaosPontilhadas";

export default async function Home() {
  const supabase = await createClient();
  const { data: entidades } = await supabase
    .from("entidades")
    .select("id, slug, nome, causa, descricao, cidade, uf, logo_url, necessidades(status), prestacoes_contas(valor)")
    .eq("status", "aprovada")
    .order("nome");

  const lista = entidades ?? [];
  let necessidadesAbertas = 0;
  let totalPrestado = 0;
  const causas: Record<string, number> = {};
  for (const e of lista) {
    for (const n of e.necessidades ?? []) if (n.status === "aberta") necessidadesAbertas++;
    for (const p of e.prestacoes_contas ?? []) totalPrestado += Number(p.valor);
    causas[e.causa] = (causas[e.causa] ?? 0) + 1;
  }

  return (
    <div>
      <section className="relative h-screen min-h-[660px] overflow-hidden">
        <MaosPontilhadas />
        <div className="absolute top-[24.5%] left-1/2 z-10 w-[min(92vw,720px)] -translate-x-1/2 text-center max-md:top-[20%]">
          <h1 className="text-[clamp(38px,3.75vw,68px)] leading-[1.04] font-medium tracking-[-0.035em]">
            <span className="block text-suave">Reconectando</span>
            quem ajuda a quem precisa.
          </h1>
          <p className="mx-auto mt-5 max-w-[360px] text-[clamp(13px,1.02vw,15.5px)] leading-snug text-apoio">
            Não é mais uma vitrine. É um lugar para ver o que cada organização precisa e como cada doação é usada.
          </p>
          <div className="brilho-arco-iris mt-[clamp(34px,3.6vw,52px)]">
            <Link href="/entidades" className="inline-block rounded-full bg-tinta px-5 py-[11px] text-[13.5px] font-medium text-white transition hover:-translate-y-px">
              Encontrar uma organização
            </Link>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-[clamp(28px,6vh,64px)] z-10 flex flex-wrap justify-center gap-x-[clamp(26px,4.6vw,66px)] gap-y-3 px-4 text-[clamp(14px,1.18vw,17px)] font-medium tracking-tight text-[#8d8d8d]">
          <span>
            <strong className="text-tinta">{lista.length}</strong> organizações aprovadas
          </span>
          <span>
            <strong className="text-tinta">{necessidadesAbertas}</strong> necessidades abertas
          </span>
          <span>
            <strong className="text-tinta">{totalPrestado.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })}</strong> em
            prestação de contas
          </span>
          <span>
            <strong className="text-tinta">{Object.keys(causas).length}</strong> causas
          </span>
        </div>
      </section>

      <section id="como-funciona" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center text-[clamp(28px,2.6vw,44px)] font-medium tracking-tight">Como funciona</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-borda bg-white p-6">
            <p className="text-sm text-suave">01</p>
            <h3 className="mt-3 font-medium">A organização se cadastra</h3>
            <p className="mt-2 text-sm text-apoio">Conta sua história, informa onde fica e é aprovada pela administração.</p>
          </div>
          <div className="rounded-2xl border border-borda bg-white p-6">
            <p className="text-sm text-suave">02</p>
            <h3 className="mt-3 font-medium">Divulga o que precisa</h3>
            <p className="mt-2 text-sm text-apoio">Dinheiro ou itens específicos, com meta e quanto já foi arrecadado.</p>
          </div>
          <div className="rounded-2xl border border-borda bg-white p-6">
            <p className="text-sm text-suave">03</p>
            <h3 className="mt-3 font-medium">Presta contas</h3>
            <p className="mt-2 text-sm text-apoio">Cada gasto fica público: data, descrição, categoria e valor.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(28px,2.6vw,44px)] font-medium tracking-tight">Organizações em destaque</h2>
          <Link href="/entidades" className="text-sm text-apoio underline-offset-4 hover:text-black hover:underline">
            Ver todas
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lista.slice(0, 3).map((e) => (
            <Link key={e.id} href={"/" + e.slug} className="rounded-2xl border border-borda bg-white p-6 transition hover:border-tinta">
              <div className="flex items-start justify-between gap-3">
              <span className="flex h-12 w-12 text-sm shrink-0 items-center justify-center overflow-hidden rounded-full bg-tinta font-semibold text-white">
                {e.logo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={e.logo_url} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span aria-hidden>{String(e.nome).split(" ").filter((p) => p.length > 2).slice(0, 2).map((p) => p[0]).join("").toUpperCase()}</span>
                )}
              </span>
                <span className="rounded-full border border-borda px-2.5 py-0.5 text-xs text-apoio">{e.causa}</span>
              </div>
              <h3 className="mt-4 text-lg font-medium">{e.nome}</h3>
              <p className="mt-1 text-sm text-suave">
                {e.cidade}
                {e.uf ? " - " + e.uf : ""}
              </p>
              <p className="mt-3 line-clamp-2 text-sm text-apoio">{e.descricao}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {Object.entries(causas).map(([causa, qtd]) => (
            <span key={causa} className="rounded-full border border-borda bg-white px-4 py-2 text-sm text-apoio">
              {causa} · {qtd}
            </span>
          ))}
        </div>
      </section>

      <section id="transparencia" className="border-y border-borda bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-2">
          <div>
            <h2 className="text-[clamp(28px,2.6vw,44px)] font-medium tracking-tight">Transparência em primeiro lugar</h2>
            <p className="mt-4 text-apoio">
              Cada organização publica como usou os recursos recebidos. Assim, quem doa acompanha o resultado, e quem recebe ganha credibilidade.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-borda p-6">
              <p className="text-sm text-suave">Total prestado em contas</p>
              <p className="mt-2 text-2xl font-medium tracking-tight">{totalPrestado.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
            </div>
            <div className="rounded-2xl border border-borda p-6">
              <p className="text-sm text-suave">Necessidades abertas</p>
              <p className="mt-2 text-2xl font-medium tracking-tight">{necessidadesAbertas}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="text-[clamp(28px,2.6vw,44px)] font-medium tracking-tight">Você representa uma ONG ou um clube de serviço?</h2>
        <p className="mx-auto mt-3 max-w-md text-apoio">Cadastre sua entidade, divulgue o que precisa e mostre o impacto de cada doação.</p>
        <Link href="/cadastrar" className="mt-8 inline-block rounded-full bg-tinta px-5 py-[11px] text-[13.5px] font-medium text-white transition hover:-translate-y-px">
          Cadastrar minha organização
        </Link>
      </section>
    </div>
  );
}
