type Arquivo = { caminho: string; linhas: number };
type Retangulo = { x: number; y: number; w: number; h: number };

export const CATEGORIAS = [
  { nome: "Páginas e rotas (app/)", cor: "#00b894" },
  { nome: "Componentes (Atomic Design)", cor: "#f2a600" },
  { nome: "Funcionalidades (features/)", cor: "#ee7fac" },
  { nome: "Infraestrutura (lib, hooks, providers)", cor: "#9b8cf0" },
];

function categoria(caminho: string) {
  if (caminho.startsWith("app/")) return 0;
  if (caminho.startsWith("components/")) return 1;
  if (caminho.startsWith("features/")) return 2;
  return 3;
}

/** Algoritmo "squarified": divide um retângulo em áreas proporcionais aos valores. */
function dividir(valores: number[], r: Retangulo): Retangulo[] {
  const total = valores.reduce((a, b) => a + b, 0) || 1;
  const escala = (r.w * r.h) / total;
  const areas = valores.map((v) => v * escala);
  const saida: Retangulo[] = [];
  let livre = { ...r };
  let linha: number[] = [];
  const pior = (l: number[], lado: number) => {
    const s = l.reduce((a, b) => a + b, 0);
    return Math.max(...l.map((a) => Math.max((lado * lado * a) / (s * s), (s * s) / (lado * lado * a))));
  };
  const fechar = () => {
    const s = linha.reduce((a, b) => a + b, 0);
    const horizontal = livre.w >= livre.h;
    const espessura = s / (horizontal ? livre.h : livre.w);
    let pos = horizontal ? livre.y : livre.x;
    for (const a of linha) {
      const comp = a / espessura;
      saida.push(horizontal ? { x: livre.x, y: pos, w: espessura, h: comp } : { x: pos, y: livre.y, w: comp, h: espessura });
      pos += comp;
    }
    livre = horizontal ? { ...livre, x: livre.x + espessura, w: livre.w - espessura } : { ...livre, y: livre.y + espessura, h: livre.h - espessura };
    linha = [];
  };
  for (const a of areas) {
    const lado = Math.min(livre.w, livre.h);
    if (linha.length && pior([...linha, a], lado) > pior(linha, lado)) fechar();
    linha.push(a);
  }
  if (linha.length) fechar();
  return saida;
}

/** Mapa de arquivos: cada retângulo é um arquivo, com área proporcional às linhas de código. */
export function Treemap({ arquivos, largura = 520, altura = 320 }: { arquivos: Arquivo[]; largura?: number; altura?: number }) {
  const grupos = CATEGORIAS.map((_, i) => arquivos.filter((a) => categoria(a.caminho) === i).sort((a, b) => b.linhas - a.linhas)).filter((g) => g.length);
  const totais = grupos.map((g) => g.reduce((t, a) => t + a.linhas, 0));
  const areasGrupo = dividir(totais, { x: 0, y: 0, w: largura, h: altura });

  return (
    <svg viewBox={`0 0 ${largura} ${altura}`} className="w-full" role="img" aria-label="Mapa de arquivos por linhas de código">
      {grupos.map((g, gi) => {
        const cor = CATEGORIAS[categoria(g[0].caminho)].cor;
        const rects = dividir(
          g.map((a) => a.linhas),
          areasGrupo[gi],
        );
        return g.map((a, i) => {
          const r = rects[i];
          return (
            <g key={a.caminho}>
              <title>{`${a.caminho} — ${a.linhas} linhas`}</title>
              <rect x={r.x + 1} y={r.y + 1} width={Math.max(0, r.w - 2)} height={Math.max(0, r.h - 2)} rx={3} fill={cor} className="hover:opacity-75" />
              {r.w > 70 && r.h > 18 && (
                <text x={r.x + 6} y={r.y + 14} fontSize={10} fill="#191919">
                  {a.caminho.split("/").pop()?.slice(0, Math.floor(r.w / 6))}
                </text>
              )}
            </g>
          );
        });
      })}
    </svg>
  );
}
