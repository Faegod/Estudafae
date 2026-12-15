import { test, expect, type Locator } from "@playwright/test";
import { mkdir } from "node:fs/promises";

// FULL_MATRIX=1 npx playwright test tests/screens.spec.ts
// Capturas de viewport, sem expor o estado de um estudante real.
const sizes = [
  [390, 844],
  [430, 932],
  [768, 1024],
  [1440, 900],
  [1920, 1080],
] as const;

for (const [width, height] of sizes) {
  for (const theme of ["light", "dark"] as const) {
    if (
      process.env.FULL_MATRIX !== "1" &&
      !(width === 390 && theme === "light") &&
      !(width === 1440 && theme === "dark")
    )
      continue;

    test(`Telas de estudo · ${width}×${height} · ${theme}`, async ({
      page,
    }) => {
      test.setTimeout(60_000);
      await mkdir("test-results/screens", { recursive: true });
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      await page.addInitScript(
        (name) => localStorage.setItem("starlight-theme", name),
        theme,
      );

      const visit = async (path: string) => {
        const response = await page.goto(path);
        expect(response?.ok(), path).toBeTruthy();
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        await expect(page.locator(".canvas")).toBeVisible();
      };

      const capture = async (name: string, target?: Locator) => {
        await page.evaluate(async () => {
          await document.fonts.ready;
        });
        if (target) {
          await expect(target).toBeVisible();
          await target.evaluate((el) => {
            const header =
              document.querySelector(".mast")?.getBoundingClientRect().height ??
              0;
            window.scrollTo({
              top:
                window.scrollY + el.getBoundingClientRect().top - header - 20,
              behavior: "instant",
            });
          });
          await expect(target).toBeInViewport();
        }
        await page.mouse.move(0, 0);
        await page.screenshot({
          path: `test-results/screens/${name}-${width}-${theme}.jpg`,
          type: "jpeg",
          quality: 90,
          animations: "disabled",
          caret: "hide",
          scale: "css",
        });
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect
          .soft(overflow, name + " excede a largura da tela")
          .toBeLessThanOrEqual(1);
      };

      await visit("./");
      await capture("dashboard");
      await visit("curriculo/");
      await capture("curriculo");
      await visit("aulas/01/");
      await capture("aula");
      await capture("simulador", page.locator("#sim-01-1"));
      await capture("laboratorio", page.locator("#laboratório-prático"));

      const note = page.locator("textarea").first();
      await note.fill(
        "Revisar a diferença entre latência e vazão na hierarquia de memória.",
      );
      await note.blur();
      await capture("anotacoes", page.locator("#anotacoes"));

      await page.getByRole("button", { name: /iniciar prova/i }).click();
      const questions = page.locator(".quiz fieldset");
      await expect(questions).toHaveCount(10);
      await capture("avaliacao", page.locator("#avaliacao"));
      for (let i = 0; i < 10; i++) {
        await questions.nth(i).getByRole("radio").first().check();
      }
      await page.getByRole("button", { name: /finalizar prova/i }).click();
      await capture("resultado", page.locator(".result").first());

      await page.locator("[data-open-modal]").click();
      await page
        .locator('#starlight__search input')
        .fill("memória");
      await expect(
        page.locator("#starlight__search a[href]").first(),
      ).toBeVisible();
      await capture("pesquisa");
    });
  }
}
