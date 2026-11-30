// Um comando para subir tudo: Supabase local + chaves + dados de exemplo + os dois MVPs.
// Uso: npm run iniciar           (Supabase local, precisa do Docker Desktop aberto)
//      npm run iniciar -- nuvem  (usa o Supabase da nuvem configurado no .env)
import { executar, abrirNoNavegador, MVPS } from "./util.mjs";

const nuvem = process.argv[2] === "nuvem";
const passo = (n, t) => console.log(`\n=== Passo ${n}/4: ${t} ===`);

function parar(mensagem) {
  console.error("\n" + mensagem);
  process.exit(1);
}

if (Number(process.versions.node.split(".")[0]) < 20) parar("Instale o Node.js 20 ou superior.");

if (nuvem) {
  passo(1, "Usando o Supabase da nuvem (.env da raiz)");
  passo(2, "Gerando .env dos MVPs");
  if (executar("node scripts/gerar-env.mjs") !== 0) parar("Confira o arquivo .env da raiz.");
} else {
  passo(1, "Iniciando o Supabase local (a primeira vez demora alguns minutos)");
  if (executar("npx supabase start") !== 0) parar("Falha ao iniciar o Supabase. O Docker Desktop está aberto?");
  passo(2, "Gerando .env com as chaves locais");
  if (executar("node scripts/gerar-env.mjs local") !== 0) parar("Falha ao gerar o .env.");
}

passo(3, "Populando o banco com dados de exemplo e preparando o assistente (RAG)");
if (executar("node scripts/seed.mjs") !== 0) parar("Falha ao popular o banco.");
if (executar("node scripts/indexar-rag.mjs") !== 0) console.warn("Aviso: o assistente não foi indexado. Confira a GEMINI_API_KEY no .env.");

passo(4, "Abrindo os dois MVPs");
for (const m of MVPS) console.log(`${m.nome}: http://localhost:${m.porta}`);
console.log("Para encerrar: Ctrl + C\n");
setTimeout(() => MVPS.forEach((m) => abrirNoNavegador(`http://localhost:${m.porta}`)), 10000);
executar("npm run dev");
