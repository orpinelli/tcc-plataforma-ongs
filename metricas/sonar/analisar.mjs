// Envia os dois MVPs para o SonarQube local (opcional).
// 1) npm run sonar:iniciar   2) crie um token em http://localhost:9000 (My Account > Security)
// 3) coloque SONAR_TOKEN=... no .env da raiz   4) npm run sonar:analisar
import { MVPS, executar, lerEnvRaiz } from "../../scripts/util.mjs";

const token = process.env.SONAR_TOKEN ?? lerEnvRaiz().SONAR_TOKEN;
if (!token) {
  console.error("Defina SONAR_TOKEN no arquivo .env da raiz (token gerado no SonarQube).");
  process.exit(1);
}

for (const mvp of MVPS) {
  const chave = `tcc-${mvp.pasta}`;
  console.log(`\nAnalisando ${mvp.nome} (projeto ${chave})...`);
  const cmd = [
    "npx -y @sonar/scan",
    "-Dsonar.host.url=http://localhost:9000",
    `-Dsonar.token=${token}`,
    `-Dsonar.projectKey=${chave}`,
    `-Dsonar.projectName="${mvp.nome}"`,
    `-Dsonar.projectBaseDir=${mvp.pasta}`,
    "-Dsonar.sources=src",
    "-Dsonar.exclusions=**/node_modules/**,**/.next/**",
  ].join(" ");
  if (executar(cmd) !== 0) process.exit(1);
}
console.log("\nPronto. Compare os dois projetos em http://localhost:9000/projects");
