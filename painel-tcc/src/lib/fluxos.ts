/**
 * Fluxos do front-end, passo a passo, nos dois MVPs.
 * Cada nó é um arquivo (ou peça) real do código; cada passo percorre uma seta.
 */
export type TipoNo = "usuario" | "rota" | "componente" | "hook" | "action" | "validacao" | "repositorio" | "infra" | "externo";

export type No = { id: string; rotulo: string; detalhe: string; tipo: TipoNo; col: number; lin: number };
export type Passo = { de: string; para: string; texto: string };
export type Fluxo = { nos: No[]; passos: Passo[] };

export const TIPOS: Record<TipoNo, { nome: string; cor: string }> = {
  usuario: { nome: "Usuário / navegador", cor: "#6b7280" },
  rota: { nome: "Página / rota", cor: "#00b894" },
  componente: { nome: "Componente", cor: "#f2a600" },
  hook: { nome: "Hook / estado", cor: "#9b8cf0" },
  action: { nome: "Server Action", cor: "#ee7fac" },
  validacao: { nome: "Validação", cor: "#e17055" },
  repositorio: { nome: "Repositório", cor: "#0984e3" },
  infra: { nome: "Infraestrutura / Adapter", cor: "#636e72" },
  externo: { nome: "Banco / serviço externo", cor: "#3f9142" },
};

const u = (lin = 0, col = 1): No => ({ id: "usuario", rotulo: "Visitante", detalhe: "Clica e preenche na tela", tipo: "usuario", col, lin });
const banco = (lin: number, col = 1, rotulo = "Supabase"): No => ({ id: "banco", rotulo, detalhe: "Postgres + RLS", tipo: "externo", col, lin });

export const FLUXOS: { id: string; titulo: string; resumo: string; A: Fluxo; B: Fluxo }[] = [
  {
    id: "doar",
    titulo: "Doar",
    resumo: "Clique em Doar, escolha de Pix ou cartão e registro de cada etapa do funil.",
    A: {
      nos: [
        u(0),
        { id: "pagina", rotulo: "[slug]/page.tsx", detalhe: "Busca a ONG e desenha os cartões", tipo: "rota", col: 0, lin: 1 },
        { id: "botao", rotulo: "BotaoDoar.tsx", detalhe: "Estado, 4 telas e gravação", tipo: "componente", col: 1, lin: 2 },
        { id: "cliente", rotulo: "lib/supabase/client.ts", detalhe: "Banco pelo navegador", tipo: "infra", col: 1, lin: 3 },
        banco(4),
      ],
      passos: [
        { de: "usuario", para: "pagina", texto: "O visitante abre a página da ONG." },
        { de: "pagina", para: "banco", texto: "A própria página consulta o banco." },
        { de: "pagina", para: "botao", texto: "Cada necessidade aberta ganha o BotaoDoar." },
        { de: "usuario", para: "botao", texto: "Clique em Doar: o mesmo componente guarda a etapa com useState e troca a tela." },
        { de: "botao", para: "cliente", texto: "O componente grava a etapa direto do navegador." },
        { de: "cliente", para: "banco", texto: "INSERT em doacoes_simuladas." },
      ],
    },
    B: {
      nos: [
        u(0),
        { id: "rota", rotulo: "[slug]/page.tsx", detalhe: "Rota fina", tipo: "rota", col: 0, lin: 1 },
        { id: "container", rotulo: "PaginaEntidadeContainer", detalhe: "Busca dados e injeta o botão", tipo: "componente", col: 0, lin: 2 },
        { id: "cartao", rotulo: "CartaoNecessidade", detalhe: "Só apresentação", tipo: "componente", col: 0, lin: 3 },
        { id: "botao", rotulo: "BotaoDoar", detalhe: "Liga hook e telas", tipo: "componente", col: 1, lin: 2 },
        { id: "hook", rotulo: "useFluxoDoacao", detalhe: "Máquina de estados", tipo: "hook", col: 2, lin: 2 },
        { id: "telas", rotulo: "Modal + Etapa*", detalhe: "4 telas de apresentação", tipo: "componente", col: 2, lin: 1 },
        { id: "action", rotulo: "registrarEtapaDoacao", detalhe: "Server Action", tipo: "action", col: 1, lin: 3 },
        { id: "schema", rotulo: "eventoDoacaoSchema", detalhe: "Zod", tipo: "validacao", col: 2, lin: 3 },
        { id: "repo", rotulo: "repositorioDoacoes", detalhe: "Único acesso à tabela", tipo: "repositorio", col: 1, lin: 4 },
        banco(5),
      ],
      passos: [
        { de: "usuario", para: "rota", texto: "O visitante abre a página da ONG." },
        { de: "rota", para: "container", texto: "A rota só entrega o slug ao container." },
        { de: "container", para: "cartao", texto: "O container busca os dados (repositórios) e passa por props." },
        { de: "container", para: "botao", texto: "O botão é injetado no cartão pela prop acao: necessidades não conhece doações." },
        { de: "usuario", para: "botao", texto: "Clique em Doar." },
        { de: "botao", para: "hook", texto: "O estado das etapas fica no hook useFluxoDoacao." },
        { de: "hook", para: "telas", texto: "O hook decide qual tela de apresentação mostrar dentro do Modal." },
        { de: "hook", para: "action", texto: "Cada etapa chama a Server Action no servidor." },
        { de: "action", para: "schema", texto: "O evento é validado com Zod." },
        { de: "action", para: "repo", texto: "Validado, segue para o repositório." },
        { de: "repo", para: "banco", texto: "INSERT em doacoes_simuladas." },
      ],
    },
  },
  {
    id: "campanha",
    titulo: "Criar campanha",
    resumo: "Formulário do painel: validação, gravação, atualização da lista e aviso de sucesso.",
    A: {
      nos: [
        u(0),
        { id: "pagina", rotulo: "painel/campanhas/page.tsx", detalhe: "Login, busca e desenho", tipo: "rota", col: 0, lin: 1 },
        { id: "form", rotulo: "GerenciarCampanhas.tsx", detalhe: "Estado, validação, gravação e lista", tipo: "componente", col: 1, lin: 2 },
        { id: "cliente", rotulo: "lib/supabase/client.ts", detalhe: "Banco pelo navegador", tipo: "infra", col: 1, lin: 3 },
        banco(4),
      ],
      passos: [
        { de: "usuario", para: "pagina", texto: "A ONG abre o painel de campanhas." },
        { de: "pagina", para: "banco", texto: "A página confere o login (getUser) e busca as campanhas." },
        { de: "pagina", para: "form", texto: "Tudo vai para um único componente de cliente." },
        { de: "usuario", para: "form", texto: "Preenche: um useState por campo e if/else para validar, no mesmo arquivo." },
        { de: "form", para: "cliente", texto: "O componente grava pelo navegador." },
        { de: "cliente", para: "banco", texto: "INSERT em campanhas." },
        { de: "form", para: "pagina", texto: "router.refresh() recarrega a página para mostrar a nova campanha." },
      ],
    },
    B: {
      nos: [
        u(0),
        { id: "rota", rotulo: "painel/campanhas/page.tsx", detalhe: "ModeloPagina + container", tipo: "rota", col: 0, lin: 1 },
        { id: "container", rotulo: "GestaoCampanhasContainer", detalhe: "Sessão e dados", tipo: "componente", col: 0, lin: 2 },
        { id: "form", rotulo: "FormCampanha", detalhe: "Átomos e moléculas", tipo: "componente", col: 1, lin: 2 },
        { id: "hook", rotulo: "useAcaoFormulario", detalhe: "useActionState genérico", tipo: "hook", col: 2, lin: 2 },
        { id: "action", rotulo: "criarCampanha", detalhe: "Server Action", tipo: "action", col: 2, lin: 3 },
        { id: "schema", rotulo: "campanhaSchema", detalhe: "Zod, erro por campo", tipo: "validacao", col: 2, lin: 4 },
        { id: "repo", rotulo: "repositorioCampanhas", detalhe: "listar / criar / excluir", tipo: "repositorio", col: 0, lin: 3 },
        { id: "aviso", rotulo: "NotificacaoProvider", detalhe: "Aviso de sucesso", tipo: "hook", col: 2, lin: 1 },
        banco(4, 0),
      ],
      passos: [
        { de: "usuario", para: "rota", texto: "A ONG abre o painel de campanhas." },
        { de: "rota", para: "container", texto: "A rota usa o modelo de página e chama o container." },
        { de: "container", para: "repo", texto: "O container confere a sessão (em cache) e pede as campanhas ao repositório." },
        { de: "repo", para: "banco", texto: "SELECT em campanhas." },
        { de: "container", para: "form", texto: "Formulário e lista recebem tudo por props." },
        { de: "usuario", para: "form", texto: "A ONG envia o formulário." },
        { de: "form", para: "hook", texto: "O hook genérico, o mesmo de todos os formulários, controla envio e erros." },
        { de: "hook", para: "action", texto: "Os dados vão para a Server Action." },
        { de: "action", para: "schema", texto: "Zod valida; se falhar, os erros voltam para cada campo." },
        { de: "action", para: "repo", texto: "Validado, o repositório grava." },
        { de: "repo", para: "banco", texto: "INSERT em campanhas e revalidatePath." },
        { de: "hook", para: "aviso", texto: "O hook mostra o aviso 'Campanha criada.'" },
      ],
    },
  },
  {
    id: "localidade",
    titulo: "Buscar por localidade",
    resumo: "Filtros por estado e cidade e ordenação pela distância até o visitante.",
    A: {
      nos: [
        u(0),
        { id: "pagina", rotulo: "entidades/page.tsx", detalhe: "Busca as ONGs", tipo: "rota", col: 0, lin: 1 },
        { id: "lista", rotulo: "ListaEntidades.tsx", detalhe: "Filtros, GPS, distância e cartões", tipo: "componente", col: 1, lin: 2 },
        { id: "gps", rotulo: "navigator.geolocation", detalhe: "Localização do navegador", tipo: "externo", col: 2, lin: 3 },
        banco(2, 0),
      ],
      passos: [
        { de: "usuario", para: "pagina", texto: "O visitante abre Encontrar organizações." },
        { de: "pagina", para: "banco", texto: "A página busca as ONGs aprovadas." },
        { de: "pagina", para: "lista", texto: "Tudo vai para um componente de cliente." },
        { de: "usuario", para: "lista", texto: "Escolhe estado e cidade: useState e filtro no mesmo arquivo." },
        { de: "lista", para: "gps", texto: "Perto de mim: o componente pede a localização." },
        { de: "gps", para: "lista", texto: "O próprio componente calcula a distância e reordena os cartões." },
      ],
    },
    B: {
      nos: [
        u(0),
        { id: "rota", rotulo: "entidades/page.tsx", detalhe: "Rota fina", tipo: "rota", col: 0, lin: 1 },
        { id: "container", rotulo: "ListaEntidadesContainer", detalhe: "Busca no repositório", tipo: "componente", col: 0, lin: 2 },
        { id: "repo", rotulo: "repositorioEntidades", detalhe: "listarAprovadas", tipo: "repositorio", col: 0, lin: 3 },
        { id: "lista", rotulo: "ListaEntidades", detalhe: "Compõe as peças", tipo: "componente", col: 1, lin: 2 },
        { id: "local", rotulo: "useLocalizacaoUsuario", detalhe: "Pede e guarda a posição", tipo: "hook", col: 2, lin: 2 },
        { id: "gps", rotulo: "navigator.geolocation", detalhe: "Localização do navegador", tipo: "externo", col: 2, lin: 3 },
        { id: "filtro", rotulo: "useFiltroEntidades", detalhe: "Estado, cidade, ordem", tipo: "hook", col: 1, lin: 3 },
        { id: "geo", rotulo: "lib/geo.ts", detalhe: "distanciaKm", tipo: "infra", col: 1, lin: 4 },
        { id: "ui", rotulo: "FiltroLocalidade + CartaoEntidade", detalhe: "Só apresentação", tipo: "componente", col: 2, lin: 1 },
        banco(4, 0),
      ],
      passos: [
        { de: "usuario", para: "rota", texto: "O visitante abre Encontrar organizações." },
        { de: "rota", para: "container", texto: "A rota chama o container." },
        { de: "container", para: "repo", texto: "O container pede as ONGs ao repositório." },
        { de: "repo", para: "banco", texto: "SELECT nas entidades aprovadas." },
        { de: "container", para: "lista", texto: "A lista recebe os dados por props." },
        { de: "lista", para: "local", texto: "Perto de mim: o hook de localização entra em ação." },
        { de: "local", para: "gps", texto: "O hook pede a posição ao navegador." },
        { de: "lista", para: "filtro", texto: "A posição vai para o hook de filtro." },
        { de: "filtro", para: "geo", texto: "A distância é calculada em lib/geo.ts, reutilizável e testável." },
        { de: "lista", para: "ui", texto: "Os componentes de apresentação só desenham filtros e cartões." },
      ],
    },
  },
  {
    id: "assistente",
    titulo: "Perguntar ao assistente",
    resumo: "RAG: vetoriza a pergunta, busca trechos parecidos e gera a resposta com o Gemini.",
    A: {
      nos: [
        u(0),
        { id: "comp", rotulo: "Assistente.tsx", detalhe: "Formulário e resposta", tipo: "componente", col: 1, lin: 1 },
        { id: "api", rotulo: "api/assistente/route.ts", detalhe: "Embedding, busca e prompt", tipo: "rota", col: 1, lin: 2 },
        { id: "gemini", rotulo: "Gemini", detalhe: "Embedding e geração", tipo: "externo", col: 2, lin: 3 },
        banco(3, 0),
      ],
      passos: [
        { de: "usuario", para: "comp", texto: "O visitante digita a pergunta." },
        { de: "comp", para: "api", texto: "O componente chama a API com fetch." },
        { de: "api", para: "gemini", texto: "A rota pede o embedding da pergunta ao Gemini." },
        { de: "api", para: "banco", texto: "A mesma rota busca os trechos parecidos (RPC)." },
        { de: "api", para: "gemini", texto: "A mesma rota monta o prompt e pede a resposta." },
        { de: "api", para: "comp", texto: "A resposta volta e o componente a desenha." },
      ],
    },
    B: {
      nos: [
        u(0),
        { id: "comp", rotulo: "Assistente", detalhe: "Formulário", tipo: "componente", col: 0, lin: 1 },
        { id: "hook", rotulo: "useAcaoFormulario", detalhe: "Mesmo hook dos formulários", tipo: "hook", col: 1, lin: 1 },
        { id: "action", rotulo: "perguntarAoAssistente", detalhe: "Server Action", tipo: "action", col: 1, lin: 2 },
        { id: "schema", rotulo: "perguntaSchema", detalhe: "Zod", tipo: "validacao", col: 0, lin: 2 },
        { id: "adapter", rotulo: "lib/ia/gemini.ts", detalhe: "Adapter do provedor de IA", tipo: "infra", col: 2, lin: 2 },
        { id: "gemini", rotulo: "Gemini", detalhe: "Embedding e geração", tipo: "externo", col: 2, lin: 3 },
        { id: "repo", rotulo: "repositorioAssistente", detalhe: "buscarTrechos", tipo: "repositorio", col: 1, lin: 3 },
        { id: "prompt", rotulo: "prompt.ts", detalhe: "Instruções e contexto", tipo: "infra", col: 0, lin: 3 },
        { id: "resposta", rotulo: "RespostaAssistente", detalhe: "Apresentação", tipo: "componente", col: 2, lin: 1 },
        banco(4),
      ],
      passos: [
        { de: "usuario", para: "comp", texto: "O visitante digita a pergunta." },
        { de: "comp", para: "hook", texto: "O formulário usa o mesmo hook genérico dos demais." },
        { de: "hook", para: "action", texto: "A pergunta vai para a Server Action." },
        { de: "action", para: "schema", texto: "Zod valida a pergunta." },
        { de: "action", para: "adapter", texto: "O Adapter vetoriza a pergunta. Trocar de provedor de IA mexe só aqui." },
        { de: "adapter", para: "gemini", texto: "Chamada ao Gemini." },
        { de: "action", para: "repo", texto: "O repositório busca os trechos parecidos." },
        { de: "repo", para: "banco", texto: "RPC buscar_documentos." },
        { de: "action", para: "prompt", texto: "prompt.ts monta instruções e contexto." },
        { de: "action", para: "adapter", texto: "O Adapter pede a resposta ao Gemini." },
        { de: "hook", para: "resposta", texto: "O hook entrega o resultado; RespostaAssistente desenha." },
      ],
    },
  },
];

/** Árvore de componentes da página pública da ONG (organograma). */
export type NoArvore = { nome: string; tipo: TipoNo; nota?: string; filhos?: NoArvore[] };

export const ARVORE_PAGINA_ONG: Record<"A" | "B", NoArvore> = {
  A: {
    nome: "app/[slug]/page.tsx",
    tipo: "rota",
    nota: "busca, calcula e desenha todas as seções (355 linhas)",
    filhos: [
      { nome: "BotaoSeguir", tipo: "componente", nota: "localStorage próprio" },
      { nome: "Galeria", tipo: "componente", nota: "ampliação da foto" },
      { nome: "BotaoDoar", tipo: "componente", nota: "estado, telas e gravação" },
    ],
  },
  B: {
    nome: "app/[slug]/page.tsx",
    tipo: "rota",
    nota: "rota fina",
    filhos: [
      {
        nome: "PaginaEntidadeContainer",
        tipo: "componente",
        nota: "busca nos repositórios",
        filhos: [
          { nome: "CabecalhoEntidade", tipo: "componente", filhos: [{ nome: "Avatar · Selo", tipo: "componente", nota: "átomos" }, { nome: "BotaoSeguir", tipo: "componente", filhos: [{ nome: "useSeguindo", tipo: "hook" }] }] },
          { nome: "SobreEntidade · ContatoEntidade", tipo: "componente", filhos: [{ nome: "Cartao", tipo: "componente", nota: "molécula" }] },
          { nome: "MapaEntidade", tipo: "componente" },
          { nome: "Galeria", tipo: "componente" },
          { nome: "ListaCampanhas", tipo: "componente", filhos: [{ nome: "CartaoCampanha", tipo: "componente", filhos: [{ nome: "BarraProgresso · Selo", tipo: "componente", nota: "átomos" }] }] },
          {
            nome: "ListaNecessidades",
            tipo: "componente",
            filhos: [
              {
                nome: "CartaoNecessidade",
                tipo: "componente",
                filhos: [{ nome: "BotaoDoar", tipo: "componente", nota: "injetado pela prop acao", filhos: [{ nome: "useFluxoDoacao", tipo: "hook" }, { nome: "Modal + Etapa*", tipo: "componente" }] }],
              },
            ],
          },
          { nome: "ListaNovidades", tipo: "componente", filhos: [{ nome: "CartaoNovidade", tipo: "componente" }] },
          { nome: "GraficosTransparencia", tipo: "componente", filhos: [{ nome: "GraficoBarrasHorizontais · GraficoColunas", tipo: "componente", nota: "moléculas" }] },
          { nome: "TabelaPrestacoes", tipo: "componente", filhos: [{ nome: "Tabela", tipo: "componente", nota: "molécula" }] },
        ],
      },
    ],
  },
};
