"use client";

import { useEffect, useRef } from "react";

// Mãos em matriz de pontos (estilo painel de LED), desenhadas a cada quadro em um <canvas>.
const FOLHA =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261030_025250_100df7b8-31fd-4614-aa4a-c1b7d5b6b273.png&w=1600&q=85";
const RECORTES = {
  LA: [0, 0.06, 0.47, 0.4],
  RA: [0.53, 0.06, 0.47, 0.4],
  LB: [0, 0.55, 0.47, 0.4],
  RB: [0.53, 0.55, 0.47, 0.4],
} as const;
const CICLO = 20;
const NIVEIS = [0, 0.26, 0.52, 0.78, 1];

const fract = (x: number) => x - Math.floor(x);
const hash = (a: number, b: number) => fract(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);
const suave = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mistura = (t: number, liga: number, desliga: number, dur: number) => suave(liga, liga + dur, t) * (1 - suave(desliga, desliga + dur, t));

export default function MaosPontilhadas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let passo = 7;
    let passoLinha = 14;
    let colunas = 0;
    let linhas = 0;
    let raio = 3;
    let sementes = new Float32Array(0);
    const campoA = document.createElement("canvas");
    const campoB = document.createElement("canvas");
    const ctxA = campoA.getContext("2d", { willReadFrequently: true })!;
    const ctxB = campoB.getContext("2d", { willReadFrequently: true })!;
    const blocos: Partial<Record<keyof typeof RECORTES, HTMLCanvasElement>> = {};
    let quadro = 0;
    const inicio = performance.now();

    function redimensionar() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas!.clientWidth;
      H = canvas!.clientHeight;
      canvas!.width = W * dpr;
      canvas!.height = H * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      passo = Math.max(5, W / 205);
      passoLinha = passo * 2.05;
      colunas = Math.ceil(W / passo);
      linhas = Math.ceil(H / passoLinha);
      raio = passo * 0.46;
      campoA.width = campoB.width = colunas;
      campoA.height = campoB.height = linhas;
      sementes = new Float32Array(colunas * linhas);
      for (let j = 0; j < linhas; j++) for (let i = 0; i < colunas; i++) sementes[j * colunas + i] = 0.55 * hash(i, j) + 0.45 * hash(j * 3.1, 7.7);
    }

    const imagem = new Image();
    imagem.crossOrigin = "anonymous";
    imagem.onload = () => {
      for (const [nome, [x, y, w, h]] of Object.entries(RECORTES)) {
        const bloco = document.createElement("canvas");
        bloco.width = 420;
        bloco.height = Math.round((420 * h * imagem.height) / (w * imagem.width));
        const c = bloco.getContext("2d")!;
        c.imageSmoothingQuality = "high";
        c.drawImage(imagem, x * imagem.width, y * imagem.height, w * imagem.width, h * imagem.height, 0, 0, bloco.width, bloco.height);
        blocos[nome as keyof typeof RECORTES] = bloco;
      }
    };
    imagem.src = FOLHA;

    function desenharMao(c: CanvasRenderingContext2D, bloco: HTMLCanvasElement | undefined, esquerda: boolean, t: number) {
      if (!bloco) return;
      const retrato = H > W;
      const a = (2 * Math.PI * t) / CICLO;
      const fase = esquerda ? 0 : Math.PI;
      const hw = W * (retrato ? 0.66 : 0.53);
      const hh = (hw * (0.4 * 1520)) / (0.47 * 2688);
      const cy = H * (retrato ? 0.66 : 0.54);
      const alcance = (0.035 * Math.sin(a + fase) + 0.012 * Math.sin(2 * a + 1.3 + fase)) * W;
      const escala = 1 + 0.07 * Math.sin(a + 0.9 + fase);
      const giro = (esquerda ? 1 : -1) * 0.045 * Math.sin(a + 2.1 + fase);
      const x = esquerda ? alcance - W * 0.045 : W - hw + W * 0.045 - alcance;
      const pivoX = esquerda ? 0 : W;
      c.save();
      c.scale(colunas / W, linhas / H);
      c.translate(pivoX, cy);
      c.rotate(giro);
      c.scale(escala, escala);
      c.translate(-pivoX, -cy);
      c.drawImage(bloco, x, cy - hh / 2, hw, hh);
      c.restore();
    }

    function render(tempo: number) {
      const t = ((tempo % CICLO) + CICLO) % CICLO;
      for (const [c, esq, dir] of [
        [ctxA, blocos.LA, blocos.RA],
        [ctxB, blocos.LB, blocos.RB],
      ] as const) {
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.fillStyle = "#fff";
        c.fillRect(0, 0, colunas, linhas);
        desenharMao(c, esq, true, t);
        desenharMao(c, dir, false, t);
      }
      const dadosA = ctxA.getImageData(0, 0, colunas, linhas).data;
      const dadosB = ctxB.getImageData(0, 0, colunas, linhas).data;
      ctx!.clearRect(0, 0, W, H);
      ctx!.fillStyle = "#0d0d0d";
      const tique = Math.floor(t * 7);
      const mEsq = mistura(t, 6.2, 14.6, 1.6);
      const mDir = mistura(t, 2.4, 10.4, 1.6);
      const retrato = H > W;
      ctx!.beginPath();
      for (let j = 0; j < linhas; j++) {
        const deslocamento = hash(j, tique) > 0.965 ? Math.round((hash(tique, j) - 0.5) * 8) : 0;
        const ey = ((j + 0.5) * passoLinha) / H - (retrato ? 0.33 : 0.385);
        for (let i = 0; i < colunas; i++) {
          const semente = sementes[j * colunas + i];
          const m = i < colunas / 2 ? mEsq : mDir;
          const usarB = semente < m;
          const origem = Math.min(colunas - 1, Math.max(0, i - deslocamento));
          const lum = (usarB ? dadosB : dadosA)[(j * colunas + origem) * 4] / 255;
          let v = Math.min(1, Math.max(0, (1 - lum - 0.16) / 0.42));
          if (v === 0) continue;
          if (m > 0.001 && m < 0.999) {
            const d = Math.abs(semente - m);
            if (d < 0.12) v *= (d / 0.12) * (hash(i + tique, j) <= 0.4 ? 0.3 : 1);
          }
          v *= 0.86 + 0.14 * Math.sin(t * 3.2 + semente * 40);
          const cx = Math.abs((i + 0.5) / colunas - 0.5);
          v *= suave(0.035, 0.11, cx);
          v *= suave(0.85, 1.25, Math.hypot(cx / (retrato ? 0.44 : 0.2), ey / 0.085));
          let nivel = 0;
          for (let k = NIVEIS.length - 1; k > 0; k--) if (v >= NIVEIS[k] - 0.13) {
            nivel = k;
            break;
          }
          if (nivel === 0) continue;
          const r = nivel === 1 ? raio * 0.38 : raio * NIVEIS[nivel];
          const px = (i + 0.5) * passo;
          const py = (j + 0.5) * passoLinha;
          ctx!.moveTo(px + r, py);
          ctx!.arc(px, py, r, 0, Math.PI * 2);
        }
      }
      ctx!.fill();
    }

    function laco(agora: number) {
      render((agora - inicio) / 1000);
      quadro = requestAnimationFrame(laco);
    }

    redimensionar();
    window.addEventListener("resize", redimensionar);
    quadro = requestAnimationFrame(laco);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("resize", redimensionar);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 block h-full w-full" />;
}
