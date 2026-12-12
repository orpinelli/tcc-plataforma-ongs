import { defineConfig, devices } from "@playwright/test";

// Os MESMOS cenários rodam nos dois MVPs. Antes: npm run iniciar (Supabase + seed) e os dois MVPs no ar.
export default defineConfig({
  testDir: "testes/e2e",
  // Cria a entidade de teste antes e a apaga no fim (testes/e2e/dados-teste.ts).
  globalSetup: "./testes/e2e/global.ts",
  timeout: 30_000,
  workers: 1,
  reporter: [["list"], ["json", { outputFile: "metricas/resultados/testes-e2e.json" }]],
  use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } },
  projects: [
    { name: "MVP A", use: { baseURL: process.env.URL_MVP_A ?? "http://localhost:3001" } },
    { name: "MVP B", use: { baseURL: process.env.URL_MVP_B ?? "http://localhost:3002" } },
  ],
});
