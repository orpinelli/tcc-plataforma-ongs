import { createClient } from "@/lib/supabase/server";
import { ChamadaOng } from "../components/ChamadaOng";
import { ComoFunciona } from "../components/ComoFunciona";
import { Destaques } from "../components/Destaques";
import { Hero } from "../components/Hero";
import { Transparencia } from "../components/Transparencia";
import { repositorioInstitucional } from "../repositorio";

/** Página inicial institucional: busca os números e compõe as seções. */
export async function PaginaInicialContainer() {
  const estatisticas = await repositorioInstitucional(await createClient()).estatisticas();
  return (
    <div>
      <Hero estatisticas={estatisticas} />
      <ComoFunciona />
      <Destaques destaques={estatisticas.destaques} causas={estatisticas.causas} />
      <Transparencia totalPrestado={estatisticas.totalPrestado} necessidadesAbertas={estatisticas.necessidadesAbertas} />
      <ChamadaOng />
    </div>
  );
}
