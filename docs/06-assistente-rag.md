# Assistente com IA (RAG)

RAG = *Retrieval-Augmented Generation* (geração aumentada por recuperação): a IA responde **só** com base nos dados da plataforma.

## Como funciona
```mermaid
flowchart LR
  P[Pergunta do visitante] --> E1[Gemini: vetor da pergunta]
  E1 --> B[(Supabase pgvector:<br/>trechos mais parecidos)]
  B --> G[Gemini: resposta usando só os trechos]
  G --> R[Resposta + fontes]
  M[Entidade altera dados] --> I[MVP reindexa a entidade] --> B
```

| Etapa | Onde |
| --- | --- |
| Tabela de vetores e busca | `supabase/migrations/20261203000000_assistente_rag.sql` (`documentos_rag`, `buscar_documentos`) |
| Indexação inicial | `npm run rag:indexar` (`scripts/indexar-rag.mjs`) |
| MVP A | `src/app/api/assistente/` (2 rotas) + `src/app/Assistente.tsx` + chamadas após cada alteração |
| MVP B | `src/features/assistente/` + `src/lib/ia/gemini.ts` (Adapter) |

Modelos: `gemini-embedding-001` (vetores de 768 posições) e `gemini-3.6-flash` (resposta; troque com `GEMINI_MODELO`).

## Configurar
1. Gere a chave gratuita em https://aistudio.google.com/apikey.
2. **Local:** acrescente `GEMINI_API_KEY=sua-chave` ao `.env` da raiz e rode `npm run env` (ou `npm run iniciar`).
3. **Vercel:** em cada MVP, *Settings › Environment Variables* › `GEMINI_API_KEY`.
4. Rode uma vez `npm run rag:indexar` para indexar os dados existentes.

Sem a chave, os MVPs funcionam normalmente e o assistente mostra "indisponível".

## Perguntas para testar
- "Quais projetos o Rotaract Club Araras-União tem?"
- "Quem faz ações contra hepatites em Limeira?"
- "Quais organizações ficam em Araras?"
- "Qual é a capital da França?" (deve responder que não encontrou na plataforma)

## Dados para o TCC
Cada pergunta é registrada (sem dados pessoais) em `perguntas_assistente`: MVP, tempo de resposta, quantidade de fontes e sucesso. Veja no painel, em **Uso real**.
