// Dados reais dos dois clubes de serviço cadastrados na plataforma.
// Só entram dados públicos e verificados (consulta em 12/12/2026); cada campo indica a fonte.
// Resumo das fontes e divergências em docs/11-clubes-de-servico.md (acervo completo: fontes F01–F35).
// Necessidades, campanhas e prestação de contas ficam vazias: esses números não são públicos
// e devem ser cadastrados pelos próprios clubes na plataforma.
// Usado por scripts/seed.mjs, scripts/gerar-seed-sql.mjs e scripts/gerar-logos.py.

export const CLUBES = [
  {
    conta: "rotary.limeira.inovacao",
    sigla: "LI", // usada só no logo gerado (não é a marca do Rotary)
    slug: "rotary-club-limeira-inovacao",
    nome: "Rotary Club Limeira-Inovação", // F01
    causa: "Saúde", // única ação pública localizada: prevenção de hepatites (F05)
    descricao: "Rotary Club do Distrito 4590, em Limeira, com reuniões às terças-feiras, às 20h.", // F01
    historia:
      "Fundado em 2025, com o apadrinhamento do Rotaract Club de Limeira, o clube integra o Distrito 4590 do Rotary International (código RI 227204). " +
      "No ano rotário 2026-27, participa da campanha Hepatite Zero, que busca eliminar as hepatites virais até 2030. " +
      "Em 18 de julho de 2026, apoiou o Semil (Serviço Especializado em Moléstias Infectocontagiosas de Limeira) no Julho Amarelo, na Praça Toledo Barros, " +
      "com testes rápidos de hepatites B e C, autotestes de HIV, kits de prevenção e vacinação. " +
      "Fontes públicas: diretório de clubes do Distrito 4590, campanha Hepatite Zero e Diário de Limeira (29/06/2026).", // F01, F04, F05
    cidade: "Limeira",
    uf: "SP",
    email_contato: "",
    telefone: "",
    // Endereço informado pela campanha Hepatite Zero (F04) e pela Associação dos Rotarianos de Limeira.
    // O diretório do Distrito (F01) traz Rua Santa Cruz, 754 – Centro; a divergência está registrada no acervo.
    endereco: "Rua Augusto Sagioro, 185 - Parque Residencial Sthalberg",
    latitude: -22.5699766, // nível da rua (OpenStreetMap, F32)
    longitude: -47.4206156,
    ano_fundacao: 2025, // 21/08/2025 (F01) ou 01/09/2025 (F03)
    site: "",
    status: "aprovada",
    necessidades: [],
    prestacoes: [],
    campanhas: [],
    novidades: [
      {
        titulo: "Julho Amarelo na Praça Toledo Barros",
        texto:
          "No sábado, 18 de julho, das 8h às 13h, o clube apoiou o Semil na ação do Julho Amarelo na Praça Toledo Barros, com testes rápidos de hepatites B e C, autotestes de HIV, kits de prevenção e vacinação. Fonte: Diário de Limeira, 29/06/2026.",
        criado_em: "2026-06-29T12:00:00Z",
      },
    ],
  },
  {
    conta: "rotaract.araras.uniao",
    sigla: "AU",
    slug: "rotaract-club-araras-uniao",
    nome: "Rotaract Club Araras-União", // F02
    causa: "Juventude e voluntariado", // "formando líderes por meio do voluntariado" (F13)
    descricao: "Rotaract Club do Distrito 4590 que reúne jovens voluntários em Araras, com reuniões semanais aos sábados.", // F02, F09, F13
    historia:
      "Fundado em 14 de agosto de 2016, com o apadrinhamento dos Rotary Clubs de Araras, Araras-Sul e Araras-Alvorada, o clube integra o Distrito 4590 do Rotary International (código RI 215256). " +
      "Em 2018, a Câmara Municipal aprovou o Dia Municipal do Rotaract em Araras, comemorado em 13 de março. " +
      "Em abril de 2019, voluntários do clube plantaram 51 árvores na Avenida Goffredo Teixeira da Silva Telles, com a Prefeitura e o Cras Pró Arara. " +
      "O clube também participou da Campanha Araras Sem Fome, criada por clubes de serviço da cidade durante a pandemia de covid-19. " +
      "Fontes públicas: diretório de clubes do Distrito 4590, Notícias de Araras (15/10/2018), Prefeitura de Araras (29/04/2019) e Gazeta Ararense.", // F02, F09, F10, F23
    cidade: "Araras",
    uf: "SP",
    email_contato: "",
    telefone: "",
    endereco: "Rua Dr. Armando Salles de Oliveira, 105 - Centro", // F02, F22
    latitude: -22.3547285, // link de mapa do próprio clube (F31)
    longitude: -47.3800262,
    ano_fundacao: 2016, // F02, F09 (o Instagram diz "Desde 2017")
    site: "https://www.instagram.com/rotaractararas/", // F02
    status: "aprovada",
    necessidades: [],
    prestacoes: [],
    campanhas: [],
    novidades: [
      {
        titulo: "Reconhecimento ao trabalho do clube",
        texto: "O clube agradeceu à vereadora Rosa pelas palavras e pelo reconhecimento ao trabalho feito em prol de Araras. Fonte: Instagram @rotaractararas, 15/11/2026.",
        criado_em: "2026-11-15T12:00:00Z",
      },
      {
        titulo: "Novo projeto de saúde mental",
        texto: "Na 4ª reunião do ano rotário, o clube deu continuidade ao projeto de Libras e apresentou um novo projeto voltado à saúde mental. Fonte: Instagram @rotaractararas, 18/08/2026.",
        criado_em: "2026-08-18T12:00:00Z",
      },
      {
        titulo: "Projeto Mãos que Falam",
        texto: "Na segunda reunião ordinária, o clube iniciou o projeto interno Mãos que Falam: a cada reunião, um associado apresenta uma palavra ou frase em Libras. Fonte: Instagram @rotaractararas, 02/08/2026.",
        criado_em: "2026-08-02T12:00:00Z",
      },
      {
        titulo: "CODIRC 2025-26 em Limeira",
        texto: "O clube participou da CODIRC 2025-26, realizada em Limeira nos dias 6 e 7 de junho. Fonte: Instagram @rotaractararas, 21/06/2026.",
        criado_em: "2026-06-21T12:00:00Z",
      },
      {
        titulo: "68ª Conferência Distrital",
        texto: "O clube participou da 68ª Conferência Distrital do Distrito 4590 e vendeu bebidas beneficentes, com renda destinada à Fundação Rotária. Fonte: Instagram @rotaractararas, 09/06/2026.",
        criado_em: "2026-06-09T12:00:00Z",
      },
      {
        titulo: "Doação de roupas à ALARA",
        texto: "A ALARA – Associação Laço Rosa de Araras recebeu uma doação de roupas do clube. Fonte: Instagram @alara.ong, 01/06/2026.",
        criado_em: "2026-06-01T12:00:00Z",
      },
      {
        titulo: "Plantio de 51 árvores",
        texto:
          "Voluntários do clube plantaram 51 árvores na Avenida Goffredo Teixeira da Silva Telles, perto do lago do Jardim Ouro Verde, com a Prefeitura de Araras. As espécies foram escolhidas com o Cras Pró Arara. Fonte: Prefeitura de Araras, 29/04/2019.",
        criado_em: "2019-04-29T12:00:00Z",
      },
      {
        titulo: "Dia Municipal do Rotaract",
        texto: "A Câmara Municipal de Araras aprovou por unanimidade o projeto que institui o Dia Municipal do Rotaract, em 13 de março. Fonte: Notícias de Araras, 15/10/2018.",
        criado_em: "2018-10-15T12:00:00Z",
      },
    ],
  },
];
