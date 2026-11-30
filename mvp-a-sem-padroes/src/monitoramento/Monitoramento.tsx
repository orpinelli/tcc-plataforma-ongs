"use client";

// INSTRUMENTAÇÃO (idêntica nos dois MVPs e fora das métricas de código).
// Registra visitas e Web Vitals no Supabase para o painel do TCC.
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";

const MVP = "A";

type Evento = { tipo: "pagina" | "web_vital" | "carregamento"; pagina: string; metrica?: string; valor?: number };

function registrar(evento: Evento) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !chave || process.env.NEXT_PUBLIC_MONITORAMENTO === "0") return;
  fetch(`${url}/rest/v1/eventos_uso`, {
    method: "POST",
    keepalive: true,
    headers: { apikey: chave, Authorization: `Bearer ${chave}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ mvp: MVP, ...evento, pagina: evento.pagina.slice(0, 200) }),
  }).catch(() => {});
}

function enviarWebVital(metrica: { name: string; value: number }) {
  registrar({ tipo: "web_vital", pagina: window.location.pathname, metrica: metrica.name, valor: metrica.value });
}

/** Tempo total do primeiro carregamento da página (Navigation Timing), enviado uma vez por acesso. */
let carregamentoEnviado = false;
function enviarCarregamento() {
  if (carregamentoEnviado) return;
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (!nav || nav.loadEventEnd <= 0) return;
  carregamentoEnviado = true;
  registrar({ tipo: "carregamento", pagina: window.location.pathname, metrica: "load", valor: Math.round(nav.loadEventEnd) });
}

export function Monitoramento() {
  const pagina = usePathname();
  useReportWebVitals(enviarWebVital);
  useEffect(() => {
    registrar({ tipo: "pagina", pagina });
  }, [pagina]);
  useEffect(() => {
    if (document.readyState === "complete") return void setTimeout(enviarCarregamento, 0);
    const aoCarregar = () => setTimeout(enviarCarregamento, 0);
    window.addEventListener("load", aoCarregar, { once: true });
    return () => window.removeEventListener("load", aoCarregar);
  }, []);
  return null;
}
