// Animações em SVG puro (SMIL): funcionam sem JavaScript.

const CHIPS = [
  { rotulo: "consulta ao banco", cor: "#00b894" },
  { rotulo: "validação", cor: "#f2a600" },
  { rotulo: "formatação", cor: "#ee7fac" },
  { rotulo: "tela", cor: "#9b8cf0" },
];

const PAGINAS_A = ["Home", "Página pública", "Login", "Painel", "Admin"];

/** MVP A: cada página faz tudo e fala direto com o banco. */
export function AnimacaoMvpA() {
  const largura = 760;
  return (
    <svg viewBox={`0 0 ${largura} 380`} className="w-full" role="img" aria-label="Arquitetura do MVP A: cada página acessa o banco diretamente">
      {PAGINAS_A.map((nome, i) => {
        const x = 20 + i * 148;
        const cx = x + 60;
        const caminho = `M ${cx} 122 C ${cx} 170, 380 170, 380 205`;
        return (
          <g key={nome}>
            <rect x={x} y={20} width={120} height={102} rx={8} fill="#ffffff" stroke="var(--serie-a)" strokeWidth={1.5} />
            <text x={cx} y={38} textAnchor="middle" fontSize={12} fontWeight={600} fill="#191919">
              {nome}
            </text>
            {CHIPS.map((c, k) => (
              <g key={c.rotulo}>
                <rect x={x + 10} y={46 + k * 18} width={100} height={14} rx={3} fill={c.cor} opacity={0.85} />
                <text x={cx} y={56.5 + k * 18} textAnchor="middle" fontSize={9} fill="#191919">
                  {c.rotulo}
                </text>
              </g>
            ))}
            <path d={caminho} fill="none" stroke="#b9c2cc" strokeWidth={1.5} />
            <circle r={5} fill="var(--serie-a)">
              <animateMotion dur="2.4s" repeatCount="indefinite" begin={`-${i * 0.45}s`} path={caminho} />
            </circle>
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${140 + i * 148} 70 L ${168 + i * 148} 70`} stroke="#ec4647" strokeDasharray="3 3" strokeWidth={1.5} />
      ))}
      <path d="M 20 330 L 44 330" stroke="#ec4647" strokeDasharray="3 3" strokeWidth={1.5} />
      <text x={50} y={334} fontSize={11} fill="#ec4647">
        a mesma lógica se repete entre as páginas
      </text>
      <rect x={310} y={205} width={140} height={36} rx={6} fill="#ffffff" stroke="#999" />
      <text x={380} y={228} textAnchor="middle" fontSize={11} fill="#191919">
        lib/supabase
      </text>
      <path d="M 380 241 L 380 290" stroke="#b9c2cc" strokeWidth={1.5} />
      <circle r={5} fill="var(--serie-a)">
        <animateMotion dur="0.8s" repeatCount="indefinite" path="M 380 241 L 380 290" />
      </circle>
      <ellipse cx={380} cy={298} rx={60} ry={10} fill="#d5e8d4" stroke="#82b366" />
      <rect x={320} y={298} width={120} height={50} fill="#d5e8d4" stroke="none" />
      <path d="M 320 298 L 320 348 M 440 298 L 440 348" stroke="#82b366" />
      <ellipse cx={380} cy={348} rx={60} ry={10} fill="#d5e8d4" stroke="#82b366" />
      <text x={380} y={330} textAnchor="middle" fontSize={12} fill="#191919">
        Supabase
      </text>
    </svg>
  );
}

const CAMADAS_B = [
  { nome: "app/ — rota fina", padrao: "Organização por funcionalidade" },
  { nome: "Container — busca os dados", padrao: "Container / Presentational" },
  { nome: "Componentes — átomos, moléculas, organismos", padrao: "Atomic Design" },
  { nome: "Hooks e Provider", padrao: "Custom Hooks + Context" },
  { nome: "Server Action — autoriza e orquestra", padrao: "Camada de ações" },
  { nome: "Schema (Zod) + Strategy", padrao: "Validação + Strategy" },
  { nome: "Repository — único acesso às tabelas", padrao: "Repository" },
  { nome: "Adapters — Supabase e Gemini", padrao: "Adapter" },
];

/** MVP B: a requisição atravessa camadas com responsabilidades separadas. */
export function AnimacaoMvpB() {
  const passo = 40;
  const fimY = 20 + CAMADAS_B.length * passo + 30;
  const duracao = 8;
  const caminho = `M 230 10 L 230 ${fimY}`;
  return (
    <svg viewBox={`0 0 760 ${fimY + 70}`} className="w-full" role="img" aria-label="Arquitetura do MVP B: requisição atravessando as camadas">
      <path d={caminho} stroke="#e6c7b3" strokeWidth={2} />
      {CAMADAS_B.map((c, i) => {
        const y = 20 + i * passo;
        const ida = (i * passo + 10) / (fimY - 10);
        const t = (ida * duracao) / 2;
        return (
          <g key={c.nome}>
            <rect x={30} y={y} width={400} height={30} rx={6} stroke="var(--serie-b)" strokeWidth={1.5} fill="#ffffff">
              <animate
                attributeName="fill"
                values="#ffffff;#ffd9bf;#ffffff;#ffffff"
                keyTimes="0;0.06;0.14;1"
                dur={`${duracao}s`}
                begin={`${t.toFixed(2)}s`}
                repeatCount="indefinite"
              />
            </rect>
            <text x={44} y={y + 19} fontSize={12} fill="#191919">
              {c.nome}
            </text>
            <rect x={460} y={y + 3} width={270} height={24} rx={4} fill="#fff9db" stroke="#d6b656" />
            <text x={472} y={y + 19} fontSize={11} fill="#191919">
              {c.padrao}
            </text>
          </g>
        );
      })}
      <circle r={7} fill="var(--serie-b)" stroke="#ffffff" strokeWidth={2}>
        <animateMotion dur={`${duracao}s`} repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" path={caminho} />
      </circle>
      <ellipse cx={230} cy={fimY + 8} rx={60} ry={10} fill="#d5e8d4" stroke="#82b366" />
      <rect x={170} y={fimY + 8} width={120} height={40} fill="#d5e8d4" />
      <path d={`M 170 ${fimY + 8} L 170 ${fimY + 48} M 290 ${fimY + 8} L 290 ${fimY + 48}`} stroke="#82b366" />
      <ellipse cx={230} cy={fimY + 48} rx={60} ry={10} fill="#d5e8d4" stroke="#82b366" />
      <text x={230} y={fimY + 34} textAnchor="middle" fontSize={12} fill="#191919">
        Supabase / Gemini
      </text>
    </svg>
  );
}
