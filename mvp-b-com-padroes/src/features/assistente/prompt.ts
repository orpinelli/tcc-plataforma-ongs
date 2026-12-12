import type { Fonte, Trecho } from "./modelo";

export const SIMILARIDADE_MINIMA = 0.3;
export const SEM_RESPOSTA = "Não encontrei essa informação na plataforma.";

export const INSTRUCOES =
  "Você é o assistente da plataforma Conecta Social, que reúne ONGs e clubes de serviço. Responda em português, de forma curta e objetiva, usando SOMENTE as informações do CONTEXTO. " +
  "Cite o nome das entidades. Se a resposta não estiver no contexto, diga que não encontrou essa informação na plataforma. Não invente dados. Escreva em texto simples, sem markdown.";

export const montarPrompt = (pergunta: string, trechos: Trecho[]) =>
  `CONTEXTO:\n${trechos.map((t, i) => `[${i + 1}] ${t.conteudo}`).join("\n")}\n\nPERGUNTA: ${pergunta}`;

/** Entidades citadas nos trechos, sem repetição. */
export const extrairFontes = (trechos: Trecho[]): Fonte[] =>
  [...new Map(trechos.map((t) => [t.entidadeSlug, { nome: t.entidadeNome, slug: t.entidadeSlug }])).values()];
