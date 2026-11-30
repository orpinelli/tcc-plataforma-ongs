"use server";

import { createClient } from "@/lib/supabase/server";
import { gerarEmbeddings, gerarResposta, iaConfigurada } from "@/lib/ia/gemini";
import { falha, validar, type ResultadoAcao } from "@/lib/resultado";
import type { Fonte } from "./modelo";
import { extrairFontes, INSTRUCOES, montarPrompt, SEM_RESPOSTA, SIMILARIDADE_MINIMA } from "./prompt";
import { repositorioAssistente } from "./repositorio";
import { perguntaSchema } from "./schemas";

export type ResultadoAssistente = ResultadoAcao & { resposta?: string; fontes?: Fonte[] };

/** RAG: 1) vetoriza a pergunta, 2) busca trechos parecidos, 3) gera a resposta só com eles. */
export async function perguntarAoAssistente(_: ResultadoAssistente, formData: FormData): Promise<ResultadoAssistente> {
  const { dados, erro } = validar(perguntaSchema, formData);
  if (erro) return erro;
  if (!iaConfigurada()) return falha("Assistente indisponível: configure a GEMINI_API_KEY.");

  const inicio = Date.now();
  const repo = repositorioAssistente(await createClient());
  try {
    const [vetor] = await gerarEmbeddings([dados.pergunta], "consulta");
    const trechos = (await repo.buscarTrechos(vetor)).filter((t) => t.similaridade >= SIMILARIDADE_MINIMA);
    const resposta = trechos.length ? (await gerarResposta(INSTRUCOES, montarPrompt(dados.pergunta, trechos))) || SEM_RESPOSTA : SEM_RESPOSTA;
    const fontes = extrairFontes(trechos);
    await repo.registrarPergunta({ pergunta: dados.pergunta, qtdFontes: fontes.length, duracaoMs: Date.now() - inicio, sucesso: true });
    return { ok: true, resposta, fontes };
  } catch (e) {
    console.error("Erro no assistente:", e);
    await repo.registrarPergunta({ pergunta: dados.pergunta, qtdFontes: 0, duracaoMs: Date.now() - inicio, sucesso: false });
    return falha("Não foi possível responder agora. Tente novamente.");
  }
}
