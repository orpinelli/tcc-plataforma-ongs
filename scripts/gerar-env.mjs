// Gera os arquivos de configuração (.env) dos dois MVPs.
//   npm run env:local  -> lê as chaves do Supabase local (precisa estar rodando)
//   npm run env        -> usa o .env da raiz (ex.: Supabase na nuvem)
import path from "node:path";
import { RAIZ, MVPS, lerEnvRaiz, escreverEnv, capturar } from "./util.mjs";

const modoLocal = process.argv[2] === "local";
const arquivoRaiz = path.join(RAIZ, ".env");

if (modoLocal) {
  const { codigo, saida } = capturar("npx supabase status -o env");
  if (codigo !== 0) {
    console.error("Não foi possível ler o Supabase local. Ele está rodando? Use: npm run supabase:iniciar");
    console.error(saida);
    process.exit(1);
  }
  const status = {};
  for (const m of saida.matchAll(/^([A-Z0-9_]+)="?([^"\r\n]*)"?$/gm)) status[m[1]] = m[2];
  const valores = {
    SUPABASE_URL: status.API_URL ?? status.SUPABASE_URL,
    SUPABASE_ANON_KEY: status.ANON_KEY ?? status.PUBLISHABLE_KEY,
    SUPABASE_SERVICE_ROLE_KEY: status.SERVICE_ROLE_KEY ?? status.SECRET_KEY,
  };
  // Mantém a chave do Gemini (e opções) que já estavam no .env.
  const anterior = lerEnvRaiz();
  for (const k of ["GEMINI_API_KEY", "GEMINI_MODELO", "GEMINI_BASE_URL"]) if (anterior[k]) valores[k] = anterior[k];
  if (Object.values(valores).some((v) => !v)) {
    console.error("Chaves não encontradas na saída do 'supabase status':\n" + saida);
    process.exit(1);
  }
  escreverEnv(arquivoRaiz, valores);
  console.log("Arquivo .env da raiz criado com as chaves do Supabase local.");
}

const env = lerEnvRaiz();
if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
  console.error("Preencha SUPABASE_URL e SUPABASE_ANON_KEY no arquivo .env da raiz (modelo: .env.example).");
  process.exit(1);
}

for (const mvp of MVPS) {
  escreverEnv(path.join(RAIZ, mvp.pasta, ".env.local"), {
    NEXT_PUBLIC_SUPABASE_URL: env.SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: env.SUPABASE_ANON_KEY,
    // Somente no servidor (sem NEXT_PUBLIC): nunca chega ao navegador.
    ...(env.GEMINI_API_KEY && { GEMINI_API_KEY: env.GEMINI_API_KEY }),
    ...(env.GEMINI_MODELO && { GEMINI_MODELO: env.GEMINI_MODELO }),
    ...(env.GEMINI_BASE_URL && { GEMINI_BASE_URL: env.GEMINI_BASE_URL }),
  });
  console.log(`${mvp.nome}: .env.local atualizado.`);
}
