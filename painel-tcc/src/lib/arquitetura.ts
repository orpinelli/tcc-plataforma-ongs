import type { Arquivo, DetalheArquivo, MetricasMvp } from "./dados";

/** Camadas do MVP B, identificadas pelo caminho do arquivo. A primeira regra que casar vence. */
export const CAMADAS_B = [
  { camada: "Rotas (app/)", padrao: "Páginas finas", regra: /^app\//, papel: "Recebem a URL e só escolhem qual container mostrar." },
  { camada: "Containers", padrao: "Container/Presentational", regra: /\/containers\//, papel: "Buscam os dados no repositório e montam a tela." },
  { camada: "Hooks", padrao: "Custom Hooks", regra: /(^|\/)hooks\//, papel: "Estado e regras de interação reutilizáveis (formulário, filtros, doação, localização)." },
  { camada: "Componentes da funcionalidade", padrao: "Presentational", regra: /^features\/[^/]+\/components\//, papel: "Só desenham o que recebem por props; não acessam o banco." },
  { camada: "Design system", padrao: "Atomic Design", regra: /^components\//, papel: "Átomos, moléculas, organismos e modelos usados por todas as telas." },
  { camada: "Server Actions", padrao: "Command", regra: /actions\.ts$/, papel: "Recebem o formulário, validam e chamam o repositório no servidor." },
  { camada: "Validação", padrao: "Schema (Zod)", regra: /schemas\.ts$/, papel: "Regras de entrada em um só lugar, com as mensagens de erro." },
  { camada: "Repositórios", padrao: "Repository", regra: /(repositorio|armazenamento)\.ts$/, papel: "Único ponto que conversa com o Supabase (ou com o navegador, no caso de seguir)." },
  { camada: "Modelo e regras", padrao: "Strategy / Domain", regra: /^features\/.*\.ts$/, papel: "Tipos, estratégias (tipos de necessidade) e cálculos da funcionalidade." },
  { camada: "Infraestrutura", padrao: "Adapter / Provider / DAL", regra: /^(lib|providers)\/|^proxy\.ts$/, papel: "Clientes do Supabase, adaptador do Gemini, formatadores e notificações." },
];

export function resumoCamadasB(arquivos: Arquivo[]) {
  const grupos = CAMADAS_B.map((c) => ({ ...c, arquivos: [] as Arquivo[] }));
  for (const a of arquivos) grupos.find((g) => g.regra.test(a.caminho))?.arquivos.push(a);
  return grupos.map((g) => ({
    camada: g.camada,
    padrao: g.padrao,
    papel: g.papel,
    qtd: g.arquivos.length,
    linhas: g.arquivos.reduce((t, a) => t + a.linhas, 0),
    exemplo: [...g.arquivos].sort((a, b) => b.linhas - a.linhas)[0]?.caminho ?? "",
  }));
}

/** Agrupa os arquivos por pasta (dois níveis), com total de arquivos e linhas. */
export function pastas(arquivos: Arquivo[]) {
  const mapa = new Map<string, { arquivos: number; linhas: number }>();
  for (const a of arquivos) {
    const partes = a.caminho.split("/");
    const pasta = partes.length >= 3 ? partes.slice(0, 2).join("/") : partes.length === 2 ? partes[0] : "(raiz)";
    const atual = mapa.get(pasta) ?? { arquivos: 0, linhas: 0 };
    mapa.set(pasta, { arquivos: atual.arquivos + 1, linhas: atual.linhas + a.linhas });
  }
  return [...mapa].map(([pasta, v]) => ({ pasta, ...v })).sort((a, b) => b.linhas - a.linhas);
}

/** Ficha técnica calculada a partir das métricas de cada MVP. */
export function ficha(m: MetricasMvp) {
  const detalhes: DetalheArquivo[] = m.detalhesArquivos ?? [];
  const linhasPor = new Map(m.listaArquivos.map((a) => [a.caminho, a.linhas]));
  const comLinhas = detalhes.map((d) => ({ ...d, linhas: linhasPor.get(d.caminho) ?? 0 }));
  return {
    clientes: detalhes.filter((d) => d.cliente).length,
    acessamBanco: detalhes.filter((d) => d.acessaBanco).map((d) => d.caminho).sort(),
    maiores: [...comLinhas].sort((a, b) => b.linhas - a.linhas).slice(0, 6),
    maisUsados: [...comLinhas].sort((a, b) => b.usadoPor - a.usadoPor).slice(0, 6),
  };
}

/** Onde fica cada responsabilidade em cada MVP (caminhos reais do código). */
export const RESPONSABILIDADES = [
  {
    tema: "Acesso ao banco",
    a: "Em cada página (page.tsx) e nos componentes de cliente Gerenciar*.tsx, BotaoDoar.tsx e FormEntidade.tsx, direto pelo navegador.",
    b: "Tabelas só em features/*/repositorio.ts (chamados por containers e Server Actions); login e sessão em features/auth/ e na rota /sair.",
  },
  {
    tema: "Validação dos formulários",
    a: "Sequência de if/else dentro de cada componente de formulário.",
    b: "Schemas Zod em features/*/schemas.ts, validados no servidor pela Server Action.",
  },
  {
    tema: "Formatação e regras",
    a: "toLocaleString e cálculos repetidos em cada tela (moeda, datas, percentuais, iniciais).",
    b: "lib/formatadores.ts, lib/texto.ts e a Strategy de tipos em features/necessidades/tipos.ts.",
  },
  {
    tema: "Estado de formulário e feedback",
    a: "useState para cada campo e mensagem de erro local em cada componente.",
    b: "Hook genérico hooks/useAcaoFormulario.ts e avisos pelo providers/NotificacaoProvider.tsx.",
  },
  {
    tema: "Interface",
    a: "Classes Tailwind repetidas em cada página.",
    b: "Atomic Design em components/ (Botao, Campo, Cartao, Modal, Cabecalho, ModeloPagina...).",
  },
  {
    tema: "Sessão e permissão",
    a: "Cada página chama supabase.auth.getUser() e decide o redirecionamento.",
    b: "Camada de acesso a dados features/auth/sessao.ts (com cache) e features/entidades/acesso.ts.",
  },
  {
    tema: "Assistente com IA (RAG)",
    a: "app/api/assistente/route.ts faz embedding, busca e prompt no mesmo arquivo.",
    b: "Adapter lib/ia/gemini.ts + indexador, prompt e repositório em features/assistente/.",
  },
  {
    tema: "Envio de fotos e logos",
    a: "Do navegador direto para o Storage (GerenciarGaleria.tsx e FormEntidade.tsx).",
    b: "Server Action valida o arquivo e o repositório envia ao Storage (features/galeria/).",
  },
  {
    tema: "Busca por localidade",
    a: "Filtros, geolocalização e cálculo de distância dentro de app/ListaEntidades.tsx.",
    b: "lib/geo.ts (cálculo), hooks/useLocalizacaoUsuario.ts, useFiltroEntidades e FiltroLocalidade.",
  },
  {
    tema: "Seguir ONGs",
    a: "BotaoSeguir.tsx e a página /seguindo leem e gravam o localStorage cada um à sua maneira.",
    b: "Store observável em features/seguir/armazenamento.ts, consumida pelo hook useSeguindo.",
  },
];

/** O caminho da funcionalidade "Doar", do clique até o banco. */
export const FLUXO_DOAR = {
  A: [
    { arquivo: "app/[slug]/page.tsx", papel: "Busca a ONG e as necessidades e desenha o botão em cada cartão." },
    { arquivo: "app/[slug]/BotaoDoar.tsx", papel: "Guarda as etapas, desenha as quatro telas e grava cada etapa no banco." },
    { arquivo: "lib/supabase/client.ts", papel: "Cliente do Supabase no navegador." },
  ],
  B: [
    { arquivo: "app/[slug]/page.tsx", papel: "Rota fina: entrega o slug ao container." },
    { arquivo: "features/entidades/containers/PaginaEntidadeContainer.tsx", papel: "Busca os dados e injeta o botão na lista pela prop acao." },
    { arquivo: "features/necessidades/components/CartaoNecessidade.tsx", papel: "Desenha a necessidade sem saber o que é doação." },
    { arquivo: "features/doacoes/components/BotaoDoar.tsx", papel: "Liga o hook às telas dentro do Modal." },
    { arquivo: "features/doacoes/hooks/useFluxoDoacao.ts", papel: "Máquina de estados: escolha → Pix ou cartão → concluída." },
    { arquivo: "features/doacoes/components/Etapa*.tsx", papel: "Quatro telas de apresentação, uma por etapa." },
    { arquivo: "features/doacoes/actions.ts + schemas.ts", papel: "Server Action valida o evento com Zod." },
    { arquivo: "features/doacoes/repositorio.ts", papel: "Grava a etapa do funil no banco." },
  ],
};
