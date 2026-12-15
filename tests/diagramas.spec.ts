import { test, expect } from "@playwright/test";

// Conferência de cada diagrama e da experiência inteira no celular e no desktop.
for (const width of [390, 1440, 768, 430, 1920]) {
  if (process.env.FULL_MATRIX !== "1" && ![390, 1440].includes(width)) continue;
  const theme = width === 390 || width === 768 ? "dark" : "light";
  test.describe("Figuras e controles em " + width, () => {
    test.use({
      viewport: { width, height: width < 500 ? 900 : 1024 },
      colorScheme: theme,
      reducedMotion: "reduce",
      hasTouch: width < 800,
      isMobile: width < 500,
    });
    test("Redes · seis páginas e painel contextual", async ({ page }) => {
      test.setTimeout(90000);
      const capture = async (name: string) => {
        await page.screenshot({
          path: "test-results/figuras/" + name + "-" + width + ".png",
          animations: "disabled",
        });
      };
      for (let i = 7; i <= 12; i++) {
        const id = String(i).padStart(2, "0");
        await page.goto("aulas/" + id + "/");
        await page.evaluate(() => document.fonts.ready);
        await page.waitForSelector("textarea:enabled");
        const sim = page.locator("#sim-" + id + "-1");
        await sim.evaluate((e) =>
          scrollBy(0, e.getBoundingClientRect().top - 80),
        );
        await capture("sim-" + id);
        const fig = page.locator(".prose img").first();
        await fig.evaluate((e) =>
          scrollBy(0, e.getBoundingClientRect().top - 90),
        );
        await expect(fig).toHaveAttribute("alt", /.{10,}/);
        await expect
          .poll(() =>
            fig.evaluate((el) => (el as HTMLImageElement).naturalWidth),
          )
          .toBeGreaterThan(0);
        await capture("fig-" + id);
        const link = page.locator('.prose a[aria-haspopup="dialog"]').first();
        if (width < 800) await link.tap();
        else await link.press("Enter");
        const viewer = page.locator("#figure-viewer");
        await expect(viewer).toBeVisible();
        const zoomed = viewer.locator("img");
        await expect
          .poll(() => zoomed.evaluate((el) => el.clientWidth))
          .toBeGreaterThan(await fig.evaluate((el) => el.clientWidth));
        if (width < 800)
          await viewer.getByRole("button", { name: "Fechar" }).tap();
        else await page.keyboard.press("Escape");
        await expect(viewer).not.toBeVisible();
        await expect(link).toBeFocused();
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
        ).toBeLessThanOrEqual(1);
      }
      await page.goto("./");
      await expect(page.locator(".highlight")).toContainText("Módulo 02");
      await page.evaluate(() => document.fonts.ready);
      await capture("painel");
    });
  });
}
