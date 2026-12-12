import Link from "next/link";
import { MaosPontilhadas } from "@/components/organisms";
import { formatarMoedaInteira } from "@/lib/formatadores";
import type { EstatisticasPublicas } from "../modelo";
import { botaoPilula } from "./estilos";

export function Hero({ estatisticas }: { estatisticas: EstatisticasPublicas }) {
  const numeros = [
    { valor: estatisticas.ongsAprovadas, rotulo: "organizações aprovadas" },
    { valor: estatisticas.necessidadesAbertas, rotulo: "necessidades abertas" },
    { valor: formatarMoedaInteira(estatisticas.totalPrestado), rotulo: "em prestação de contas" },
    { valor: estatisticas.causas.length, rotulo: "causas" },
  ];

  return (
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
          <Link href="/entidades" className={botaoPilula}>
            Encontrar uma organização
          </Link>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-[clamp(28px,6vh,64px)] z-10 flex flex-wrap justify-center gap-x-[clamp(26px,4.6vw,66px)] gap-y-3 px-4 text-[clamp(14px,1.18vw,17px)] font-medium tracking-tight text-[#8d8d8d]">
        {numeros.map((n) => (
          <span key={n.rotulo}>
            <strong className="text-tinta">{n.valor}</strong> {n.rotulo}
          </span>
        ))}
      </div>
    </section>
  );
}
