import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";
test("Estudo, backup e restauração após recarregar", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/_astro/Education.*.js", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await route.continue();
  });
  await page.goto("./");
  await page.getByRole("link", { name: "Iniciar aula" }).click();
  await page.getByRole("button", { name: "Favoritar" }).click();
  await expect(page.getByRole("button", { name: "Favoritar" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.locator("textarea").fill("Minha nota de estudo");
  await page.getByRole("button", { name: "Marcar como concluída" }).click();
  await page.reload();
  await expect(page.locator("textarea")).toHaveValue("Minha nota de estudo");
  await expect(page.getByRole("button", { name: "Favoritar" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const sim = page.locator("#sim-01-1");
  const button = sim.getByRole("button", {
    name: "Acessar bloco 1",
    exact: true,
  });
  await button.click();
  await expect(sim.getByRole("status")).toContainText("veio de L2");
  await button.click();
  await expect(sim.getByRole("status")).toContainText("veio de L1");
  await page.getByRole("button", { name: "Mostrar resposta" }).click();
  await page.getByRole("button", { name: "Lembrei" }).click();
  await page.goto("dados/");
  const d = page.waitForEvent("download");
  await page.getByText("Exportar JSON").click();
  const backup = await readFile(await (await d).path());
  expect(JSON.parse(backup.toString()).done).toEqual(["01"]);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  const upload = page.locator("input[type=file]");
  await expect(upload).toBeEnabled();
  await upload.setInputFiles({
    name: "teste.json",
    mimeType: "application/json",
    buffer: Buffer.from("{}"),
  });
  await expect(page.getByRole("status")).toContainText("inválido");
  await upload.setInputFiles({
    name: "meu.json",
    mimeType: "application/json",
    buffer: backup,
  });
  await page.getByText("Substituir meus dados").click();
  await page.goto("anotacoes/");
  await expect(page.locator(".note")).toHaveText("Minha nota de estudo");
  await page.goto("aulas/03/");
  await expect(page.locator(".lesson-head")).toBeVisible();
  await page.waitForFunction(
    () =>
      JSON.parse(localStorage.getItem("it-academy:1") || "{}").last === "03",
  );
  await page.goto("./");
  await expect(
    page.getByRole("link", { name: "Continuar aula" }),
  ).toHaveAttribute("href", /aulas\/03\//);
  expect(errors).toEqual([]);
});
test("Menu por teclado, tema e busca em português", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await page.locator("#open-nav").press("Enter");
  await expect(page.locator("#nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#nav")).not.toBeVisible();
  const before = await page.locator("html").getAttribute("data-theme");
  await page.locator("#theme").click();
  await page.reload();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", before!);
  await page.keyboard.press("Control+k");
  const search = page.locator("#starlight__search");
  await search.locator("input").fill("zzqwertyxxyy");
  await expect(search).toContainText("Nenhum resultado");
  await search.locator("input").fill("arquitetura");
  await search.locator('a[href*="/aulas/01/"]').first().click();
  await expect(page.locator("h1")).toHaveText("Arquitetura de computadores");
});
for (const theme of ["light", "dark"] as const) {
  test("Acessibilidade e larguras · " + theme, async ({ page }) => {
    test.setTimeout(210000);
    await page.emulateMedia({ colorScheme: theme });
    for (const path of [
      "./",
      "curriculo/",
      "dados/",
      "desempenho/",
      ...Array.from(
        { length: 12 },
        (_, i) => "aulas/" + String(i + 1).padStart(2, "0") + "/",
      ),
    ]) {
      await page.setViewportSize({
        width: theme === "light" ? 1440 : 390,
        height: 900,
      });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const report = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect
        .soft(
          report.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
          path,
        )
        .toEqual([]);
      if (path.startsWith("aulas")) {
        await expect(
          page.locator(".prose table thead th").first(),
        ).toBeVisible();
        await expect(
          page.locator(".prose p").filter({ hasText: /^\s*\|.*\|/ }),
        ).toHaveCount(0);
        await expect(page.locator(".prose img").first()).toBeVisible();
        expect(
          await page
            .locator(".prose img")
            .first()
            .evaluate((el) => (el as HTMLImageElement).naturalWidth),
        ).toBeGreaterThan(0);
      }
      expect
        .soft(
          await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
          path,
        )
        .toBeLessThanOrEqual(1);
    }
  });
}
test("A prova mostra correções, mantém o histórico e não impede o avanço", async ({
  page,
}) => {
  const { default: bank } = await import("../src/data/questions.json", {
    with: { type: "json" },
  });
  await page.goto("aulas/01/#avaliacao");
  await page.getByText("Iniciar prova").click();
  for (const field of await page.locator(".quiz fieldset").all()) {
    const question = (await field.locator("legend").innerText()).replace(
      /^\d+\. /,
      "",
    );
    const q = bank["01"].find((q) => q.q === question)!;
    await field.getByRole("radio", { name: q.a[1], exact: true }).check();
  }
  await page.getByText("Finalizar prova").click();
  await expect(page.locator(".result h3")).toHaveText(
    "0% de acertos · 0 de 10",
  );
  await page.getByRole("link", { name: "Próxima aula", exact: true }).click();
  await expect(page.locator("h1")).toContainText("Sistemas binários");
  await page.goto("desempenho/");
  await expect(page.locator(".directory details")).toHaveCount(1);
  await page.goto("revisao/");
  await expect(page.locator(".directory details")).toHaveCount(10);
});
