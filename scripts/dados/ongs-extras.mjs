// 20 ONGs fictícias para ter mais dados (estados, cidades e causas variados).
// Usadas por scripts/seed.mjs (local) e scripts/gerar-seed-extras.mjs (SQL para a nuvem).
// Os logos ficam em <mvp>/public/logos/<slug>.png (gerados por scripts/gerar-logos.py).

const BASE = [
  ["Mãos que Alimentam", "Combate à fome", "Recife", "PE", -8.0476, -34.877, 2009, "Rua da Aurora, 300 - Boa Vista", "Distribui cestas básicas e refeições para famílias em insegurança alimentar."],
  ["Instituto Aprender Juntos", "Educação", "Salvador", "BA", -12.9714, -38.5014, 2014, "Av. Sete de Setembro, 1500 - Centro", "Reforço escolar e alfabetização de jovens e adultos."],
  ["Lar Bem-Viver", "Idosos", "Belo Horizonte", "MG", -19.9167, -43.9345, 1995, "Rua dos Guajajaras, 800 - Centro", "Casa de longa permanência para idosos sem apoio familiar."],
  ["Abrigo Quatro Patas", "Proteção animal", "Curitiba", "PR", -25.4284, -49.2733, 2012, "Rua XV de Novembro, 2100 - Alto da XV", "Resgate e adoção de cães e gatos abandonados."],
  ["Rede Verde Cerrado", "Meio ambiente", "Brasília", "DF", -15.7939, -47.8828, 2016, "SCS Quadra 2 - Asa Sul", "Plantio de mudas nativas e educação ambiental em escolas."],
  ["Casa Acolher Mulheres", "Mulheres", "Porto Alegre", "RS", -30.0346, -51.2177, 2011, "Rua dos Andradas, 1000 - Centro Histórico", "Acolhimento e capacitação profissional para mulheres."],
  ["Projeto Bola na Rede", "Esporte", "Rio de Janeiro", "RJ", -22.9068, -43.1729, 2015, "Rua da Passagem, 120 - Botafogo", "Futebol e reforço escolar para crianças e adolescentes."],
  ["Associação Incluir", "Pessoas com deficiência", "Fortaleza", "CE", -3.7319, -38.5267, 2008, "Av. Santos Dumont, 2000 - Aldeota", "Terapias e inclusão de pessoas com deficiência."],
  ["Teto Solidário Manaus", "Moradia", "Manaus", "AM", -3.119, -60.0217, 2020, "Av. Eduardo Ribeiro, 500 - Centro", "Reformas emergenciais em moradias precárias."],
  ["Ponto de Cultura Raízes", "Cultura", "São Luís", "MA", -2.5307, -44.3068, 2007, "Rua Portugal, 200 - Praia Grande", "Oficinas de música, dança e artesanato maranhense."],
  ["Sorriso de Criança", "Crianças", "Goiânia", "GO", -16.6869, -49.2648, 2013, "Av. Goiás, 900 - Setor Central", "Atividades no contraturno e apoio a famílias com crianças pequenas."],
  ["Banco de Alimentos Vale", "Combate à fome", "São José dos Campos", "SP", -23.2237, -45.9009, 2017, "Rua Sete de Setembro, 400 - Centro", "Arrecada alimentos e repassa a 40 entidades da região."],
  ["Patinhas de Floripa", "Proteção animal", "Florianópolis", "SC", -27.5954, -48.548, 2018, "Rua Felipe Schmidt, 700 - Centro", "Castração e cuidados veterinários para animais de rua."],
  ["Saúde em Movimento", "Saúde", "Belém", "PA", -1.4558, -48.4902, 2010, "Av. Presidente Vargas, 600 - Campina", "Mutirões de saúde e prevenção em bairros periféricos."],
  ["Biblioteca Comunitária Ler Mais", "Educação", "Campinas", "SP", -22.9099, -47.0626, 2019, "Rua Barão de Jaguara, 1100 - Centro", "Biblioteca aberta e clube de leitura para todas as idades."],
  ["Recicla Bairro", "Meio ambiente", "Santos", "SP", -23.9608, -46.3336, 2016, "Rua XV de Novembro, 150 - Centro", "Coleta seletiva com renda para catadores locais."],
  ["Amparo Idosos Natal", "Idosos", "Natal", "RN", -5.7945, -35.211, 2004, "Av. Rio Branco, 300 - Cidade Alta", "Centro-dia com atividades e alimentação para idosos."],
  ["Música para Todos", "Cultura", "Piracicaba", "SP", -22.73, -47.648, 2012, "Rua Moraes Barros, 900 - Centro", "Aulas gratuitas de música e orquestra jovem."],
  ["Abraço Solidário", "Moradia", "São Paulo", "SP", -23.5505, -46.6333, 2014, "Rua Direita, 250 - Sé", "Apoio à população em situação de rua: banho, roupas e encaminhamento."],
  ["Horta Viva Comunidade", "Combate à fome", "Ribeirão Preto", "SP", -21.17, -47.81, 2022, "Rua Visconde de Inhaúma, 600 - Centro", "Hortas comunitárias que abastecem cozinhas solidárias."],
];

const PENDENTES = new Set(["Teto Solidário Manaus", "Horta Viva Comunidade"]);

/** Necessidades típicas de cada causa: [dinheiro, item]. */
const NECESSIDADES = {
  "Combate à fome": [["Compra de alimentos do mês", 8000], ["Cestas básicas", 200, "cestas"]],
  Educação: [["Bolsas para educadores", 6000], ["Kits de material escolar", 150, "kits"]],
  Idosos: [["Reforma dos quartos", 12000], ["Fraldas geriátricas", 300, "pacotes"]],
  "Proteção animal": [["Mutirão de castração", 7000], ["Ração", 500, "kg"]],
  "Meio ambiente": [["Viveiro de mudas", 5000], ["Mudas nativas", 1000, "mudas"]],
  Mulheres: [["Curso de capacitação", 9000], ["Kits de higiene", 120, "kits"]],
  Esporte: [["Transporte para campeonatos", 4000], ["Uniformes", 60, "uniformes"]],
  "Pessoas com deficiência": [["Sessões de fisioterapia", 10000], ["Cadeiras de rodas", 8, "cadeiras"]],
  Moradia: [["Material de construção", 15000], ["Cobertores", 400, "cobertores"]],
  Cultura: [["Instrumentos musicais", 7000], ["Figurinos", 50, "peças"]],
  Crianças: [["Lanches do contraturno", 5000], ["Brinquedos educativos", 100, "brinquedos"]],
  Saúde: [["Exames de rotina", 9000], ["Kits de primeiros socorros", 80, "kits"]],
};

/** Categoria dos gastos com materiais, conforme a causa. */
const CATEGORIA_DA_CAUSA = { Educação: "Educação", Saúde: "Saúde", Idosos: "Saúde", "Proteção animal": "Saúde", "Pessoas com deficiência": "Saúde", Crianças: "Educação" };

const slugDe = (nome) =>
  nome
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Data relativa a hoje (AAAA-MM-DD). */
const emDias = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

export const ONGS_EXTRAS = BASE.map(([nome, causa, cidade, uf, latitude, longitude, ano, endereco, descricao], i) => {
  const slug = slugDe(nome);
  const [dinheiro, item] = NECESSIDADES[causa];
  const fator = 0.2 + ((i * 37) % 70) / 100; // progresso entre 20% e 89%
  return {
    email: `${slug}@exemplo.org`,
    dono: `Responsável ${nome}`,
    slug,
    nome,
    causa,
    descricao,
    historia: `Em atividade desde ${ano}. ${descricao} Todo o trabalho é feito por voluntários e mantido por doações.`,
    cidade,
    uf,
    endereco,
    latitude,
    longitude,
    ano_fundacao: ano,
    email_contato: `${slug}@exemplo.org`,
    logo_url: `/logos/${slug}.png`,
    status: PENDENTES.has(nome) ? "pendente" : "aprovada",
    necessidades: [
      { tipo: "dinheiro", titulo: dinheiro[0], descricao: "", meta: dinheiro[1], arrecadado: Math.round(dinheiro[1] * fator) },
      { tipo: "item", titulo: item[0], descricao: "", meta: item[1], arrecadado: Math.round(item[1] * (1 - fator / 2)), unidade: item[2] },
    ],
    prestacoes: [0, 1, 2].map((k) => ({
      data: `2026-${String(8 + k).padStart(2, "0")}-${String(5 + ((i * 7 + k * 9) % 22)).padStart(2, "0")}`,
      descricao: ["Compras do mês", "Contas de água e luz", "Materiais para as atividades"][k],
      categoria: ["Alimentação", "Manutenção", CATEGORIA_DA_CAUSA[causa] ?? "Outros"][k],
      valor: 400 + ((i * 131 + k * 257) % 2600),
    })),
    campanhas:
      i % 3 === 0
        ? [{ titulo: "Campanha de fim de ano", descricao: "Ajude a fechar o ano com as contas em dia.", meta: 5000, arrecadado: Math.round(5000 * fator), termina_em: emDias(10 + i) }]
        : [],
    novidades:
      i % 2 === 0
        ? [{ titulo: "Obrigado pelo apoio!", texto: "Neste mês, ampliamos o atendimento graças às doações recebidas.", criado_em: emDias(-(i + 1)) + "T12:00:00Z" }]
        : [],
  };
});
