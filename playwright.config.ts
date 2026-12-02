import { defineConfig, devices } from "@playwright/test";

// Os MESMOS cenários rodam nos dois MVPs. Antes: npm run iniciar (Supabase local + seed) e os dois MVPs no ar.
export default defineConfig({
  testDir: "testes/e2e",
  timeout: 30_000,
  workers: 1,
  reporter: [["list"], ["json", { outputFile: "metricas/resultados/testes-e2e.json" }]],
  use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } },
  projects: [
    { name: "MVP A", use: { baseURL: process.env.URL_MVP_A ?? "http://localhost:3001" } },
    { name: "MVP B", use: { baseURL: process.env.URL_MVP_B ?? "http://localhost:3002" } },
  ],
});
