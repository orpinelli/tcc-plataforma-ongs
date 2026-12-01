"use client";

import { useEffect, useRef, useState } from "react";
import { TIPOS, type Fluxo, type No } from "@/lib/fluxos";

const LARGURA = 600;
const NO_L = 172;
const NO_A = 44;
const LINHA = 78;
const COLUNAS = [20 + NO_L / 2, LARGURA / 2, LARGURA - 20 - NO_L / 2];
const DURACAO = 1100; // ms do ponto andando em cada seta
const PAUSA = 900; // ms parado no destino, para ler o texto

const centro = (n: No) => ({ x: COLUNAS[n.col], y: 30 + n.lin * LINHA + NO_A / 2 });

/** Ponto na borda do retângulo, na direção de outro ponto: as setas não entram nas caixas. */
function borda(de: { x: number; y: number }, para: { x: number; y: number }) {
  const dx = para.x - de.x;
  const dy = para.y - de.y;
  const escala = Math.min(Math.abs(NO_L / 2 / (dx || 1e-9)), Math.abs(NO_A / 2 / (dy || 1e-9)));
  return { x: de.x + dx * escala, y: de.y + dy * escala };
}

type Props = { fluxo: Fluxo; cor: string; rotulo: string; tocando: boolean };

/** Diagrama animado: um ponto percorre as setas na ordem dos passos e o texto explica cada um. */
export function DiagramaFluxo({ fluxo, cor, rotulo, tocando }: Props) {
  const [passo, setPasso] = useState(0);
  const [t, setT] = useState(0);
  const inicio = useRef<number | null>(null);
  const total = fluxo.passos.length;

  useEffect(() => {
    if (!tocando) return;
    let quadro = 0;
    const animar = (agora: number) => {
      inicio.current ??= agora;
      const decorrido = agora - inicio.current;
      if (decorrido >= DURACAO + PAUSA) {
        inicio.current = agora;
        setT(0);
        setPasso((p) => (p + 1) % total);
      } else setT(Math.min(1, decorrido / DURACAO));
      quadro = requestAnimationFrame(animar);
    };
    quadro = requestAnimationFrame(animar);
    return () => cancelAnimationFrame(quadro);
  }, [tocando, total]);

  const irPara = (p: number) => {
    inicio.current = null;
    setPasso((p + total) % total);
    setT(1);
  };

  const porId = new Map(fluxo.nos.map((n) => [n.id, n]));
  const atual = fluxo.passos[passo];
  const altura = 30 + (Math.max(...fluxo.nos.map((n) => n.lin)) + 1) * LINHA;
  const visitados = new Set(fluxo.passos.slice(0, passo).map((p) => `${p.de}>${p.para}`));
  const arestas = [...new Map(fluxo.passos.map((p) => [`${p.de}>${p.para}`, p])).values()];

  const trecho = (de: string, para: string) => {
    const a = centro(porId.get(de)!);
    const b = centro(porId.get(para)!);
    return { a: borda(a, b), b: borda(b, a) };
  };
  const { a, b } = trecho(atual.de, atual.para);
  const facil = 1 - Math.pow(1 - t, 3);
  const ponto = { x: a.x + (b.x - a.x) * facil, y: a.y + (b.y - a.y) * facil };

  return (
    <figure className="cartao p-4" style={{ borderTop: `4px solid ${cor}` }}>
      <figcaption className="mb-2 flex items-center justify-between gap-2 text-sm">
        <span className="font-semibold">{rotulo}</span>
        <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
          {fluxo.nos.length} peças · {total} passos
        </span>
      </figcaption>
      <svg viewBox={`0 0 ${LARGURA} ${altura}`} className="w-full" role="img" aria-label={`${rotulo}: ${fluxo.passos.map((p) => p.texto).join(" ")}`}>
        <defs>
          <marker id={`seta-${rotulo}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa3ad" />
          </marker>
          <marker id={`seta-ativa-${rotulo}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={cor} />
          </marker>
        </defs>
        {arestas.map((p) => {
          const chave = `${p.de}>${p.para}`;
          const ativa = chave === `${atual.de}>${atual.para}`;
          const s = trecho(p.de, p.para);
          return (
            <line
              key={chave}
              x1={s.a.x}
              y1={s.a.y}
              x2={s.b.x}
              y2={s.b.y}
              stroke={ativa ? cor : visitados.has(chave) ? "#c3c9cf" : "#e3e6e9"}
              strokeWidth={ativa ? 2.5 : 1.5}
              markerEnd={`url(#${ativa ? "seta-ativa-" : "seta-"}${rotulo})`}
            />
          );
        })}
        {fluxo.nos.map((n) => {
          const c = centro(n);
          const destaque = n.id === atual.para || n.id === atual.de;
          const tipo = TIPOS[n.tipo];
          return (
            <g key={n.id} style={{ transition: "opacity .3s" }} opacity={destaque ? 1 : 0.78}>
              <rect
                x={c.x - NO_L / 2}
                y={c.y - NO_A / 2}
                width={NO_L}
                height={NO_A}
                rx={8}
                fill="#ffffff"
                stroke={tipo.cor}
                strokeWidth={destaque ? 3 : 1.5}
                style={{ filter: n.id === atual.para && t >= 1 ? `drop-shadow(0 0 6px ${tipo.cor})` : undefined }}
              />
              <rect x={c.x - NO_L / 2} y={c.y - NO_A / 2} width={6} height={NO_A} rx={3} fill={tipo.cor} />
              <text x={c.x + 3} y={c.y - 3} textAnchor="middle" fontSize={11} fontWeight={600} fill="#191919">
                {n.rotulo}
              </text>
              <text x={c.x + 3} y={c.y + 12} textAnchor="middle" fontSize={9.5} fill="#5f6b76">
                {n.detalhe}
              </text>
            </g>
          );
        })}
        <circle cx={ponto.x} cy={ponto.y} r={6} fill={cor} stroke="#fff" strokeWidth={2} />
      </svg>
      <div className="mt-3 flex items-start gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white" style={{ background: cor }}>
          {passo + 1}
        </span>
        <p className="min-h-10 flex-1 text-sm" aria-live="polite">
          {atual.texto}
        </p>
        <div className="flex shrink-0 gap-1">
          <button onClick={() => irPara(passo - 1)} className="rounded border px-2 py-1 text-xs" style={{ borderColor: "var(--border)" }} aria-label="Passo anterior">
            ←
          </button>
          <button onClick={() => irPara(passo + 1)} className="rounded border px-2 py-1 text-xs" style={{ borderColor: "var(--border)" }} aria-label="Próximo passo">
            →
          </button>
        </div>
      </div>
    </figure>
  );
}
