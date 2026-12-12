import { expect, test } from "@playwright/test";
import { SLUG_TESTE } from "./dados-teste";

test.beforeEach(async ({ page }) => {
  page.on("pageerror", (e) => {
    throw e;
  });
});

test("busca uma organização sem acento na página de entidades", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Encontrar uma organização" }).click();
  await expect(page).toHaveURL(/\/entidades$/);
  await page.getByPlaceholder("Buscar por nome, cidade ou descrição").fill("uniao");
  await expect(page.getByRole("heading", { name: "Rotaract Club Araras-União" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Rotary Club Limeira-Inovação" })).toHaveCount(0);
});

test("filtra por estado e cidade e ordena pela distância", async ({ browser, baseURL }) => {
  // Posição no endereço de reuniões do Rotaract Club Araras-União.
  const contexto = await browser.newContext({ baseURL, geolocation: { latitude: -22.3547, longitude: -47.38 }, permissions: ["geolocation"] });
  const page = await contexto.newPage();
  await page.goto("/entidades");
  await page.getByRole("button", { name: /^SP · \d+$/ }).click();
  await page.getByLabel("Filtrar por cidade").selectOption("Araras");
  await expect(page.getByText(/encontradas? em Araras - SP/)).toBeVisible();
  await page.getByLabel("Filtrar por estado").selectOption("");
  await page.getByRole("button", { name: "Perto de mim" }).click();
  await expect(page.getByText(/ordenadas pela distância até você/)).toBeVisible();
  await expect(page.getByText("a menos de 1 km").first()).toBeVisible();
  await contexto.close();
});

test("página de um clube mostra a história e as novidades", async ({ page }) => {
  await page.goto("/rotaract-club-araras-uniao");
  await expect(page.getByRole("heading", { name: "Rotaract Club Araras-União", level: 1 })).toBeVisible();
  await expect(page.getByText(/Fundado em 14 de agosto de 2016/)).toBeVisible();
});

test("página pública mostra necessidades e progresso", async ({ page }) => {
  await page.goto("/" + SLUG_TESTE);
  await expect(page.getByRole("heading", { name: "Item de teste", exact: true })).toBeVisible();
  await expect(page.getByText("120 de 300 pacotes")).toBeVisible();
});

test("doação simulada por Pix até a confirmação", async ({ page }) => {
  await page.goto("/" + SLUG_TESTE);
  await page.getByRole("button", { name: "Doar" }).first().click();
  const dialogo = page.getByRole("dialog");
  await dialogo.getByRole("button", { name: "R$ 100" }).click();
  await dialogo.getByRole("button", { name: /Pix/ }).click();
  await dialogo.getByRole("button", { name: "Simular pagamento" }).click();
  await expect(dialogo.getByText("Doação simulada concluída")).toBeVisible();
});

test("novidades carregam", async ({ page }) => {
  await page.goto("/novidades");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("login com senha errada mostra o erro", async ({ page }) => {
  await page.goto("/entrar");
  await page.getByLabel("E-mail").fill("rotaract.araras.uniao@conectasocial.test");
  await page.getByLabel("Senha").fill("errada1");
  await page.getByRole("button", { name: "Entrar" }).last().click();
  await expect(page.getByText("E-mail ou senha incorretos.")).toBeVisible();
});
