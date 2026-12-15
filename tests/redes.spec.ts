import { readFile } from "node:fs/promises";
import { test, expect, type Locator } from "@playwright/test";
import curriculum from "../src/data/curriculum.json" with { type: "json" };
import bank from "../src/data/questions.json" with { type: "json" };

const ids = ["07", "08", "09", "10", "11", "12"] as const;
type Id = (typeof ids)[number];

async function experiment(sim: Locator, id: Id) {
  const output = sim.getByRole("status");
  const before = await output.innerText();
  const button = (name: string) =>
    sim.getByRole("button", { name, exact: true });
  switch (id) {
    case "07":
      await expect(output).toContainText("158 B");
      await sim.getByLabel("Transporte").selectOption("UDP");
      await button("1 B").press("Enter");
      await expect(output).toContainText("64 B");
      await expect(output).toContainText("17 B de preenchimento");
      break;
    case "08":
      await button("A → C").press("Enter");
      await expect(output).toContainText("Unicast desconhecido");
      await button("C → A").click();
      await button("A → C").click();
      await expect(output).toContainText("Unicast conhecido");
      await sim.getByLabel("Estação C no Wi-Fi").selectOption("Na VLAN 20");
      await button("A → difusão").click();
      await expect(output).toContainText("VLANs diferentes");
      break;
    case "09":
      await expect(output).toContainText("62 utilizáveis");
      await sim.getByLabel("Comprimento do prefixo").press("ArrowRight");
      await expect(output).toContainText("30 utilizáveis");
      await sim
        .getByLabel("Plano", { exact: false })
        .first()
        .selectOption("IPv6");
      await sim.getByLabel("Índice da sub-rede").press("End");
      await expect(output).toContainText("2001:db8:1200:abff::/64");
      break;
    case "10":
      await expect(output).toContainText("192.0.2.66");
      await button("Desativar /25").press("Enter");
      await expect(output).toContainText("192.0.2.65");
      await sim.getByLabel("Destino IPv4").selectOption("192.0.2.90");
      await expect(output).toContainText("direta");
      await sim.getByLabel("Destino IPv4").selectOption("203.0.113.8");
      await button("Desativar /0").click();
      await expect(output).toContainText("Sem rota");
      break;
    case "11":
      await expect(output).toContainText("160 ms");
      await sim.getByLabel("Conexão HTTPS").selectOption("Reutilizada");
      await expect(output).toContainText("55 ms");
      await sim.getByLabel("Ida e volta (RTT)").press("ArrowRight");
      await expect(output).toContainText("56 ms");
      break;
    case "12":
      await button("Rota").press("Enter");
      await expect(output).toContainText("Reveja a hipótese");
      for (const [index, hypothesis] of [
        "Resolução de nomes",
        "Enlace",
        "Serviço disponível",
        "Serviço HTTP",
        "Rota",
      ].entries()) {
        await sim.getByLabel("Registro sintético").selectOption({ index });
        await button(hypothesis).click();
        await expect(output).toContainText("Hipótese sustentada");
      }
      break;
  }
  await expect(output).not.toHaveText(before);
  await button("Reiniciar").press("Enter");
  await expect(output).toHaveText(before);
}

for (const [i, id] of ids.entries()) {
  const title = curriculum[1].lessons[i].title;
  test(
    "02.0" +
      (i + 1) +
      " · " +
      title +
      " · laboratório, modelo, duas provas e recarga",
    async ({ page }) => {
      test.setTimeout(90000);
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("laboratorios/");
      await page.locator('.entry[href*="/aulas/' + id + '/"]').click();
      await expect(page.locator("h1")).toHaveText(title);
      await expect(page.locator(".lesson-head .eyebrow")).toContainText(
        "Módulo 02",
      );
      await expect(page.locator("#laboratório-prático")).toBeInViewport();
      await expect(page.locator(".prose .katex").first()).toBeAttached();
      await expect(page.locator(".prose .katex-error")).toHaveCount(0);
      await expect(page.locator(".prose pre").first()).toBeVisible();
      const downloading = page.waitForEvent("download");
      await page.locator(".prose a[download]").click();
      const artifact = await downloading;
      expect(artifact.suggestedFilename()).toBe("redes-02-0" + (i + 1) + ".py");
      const mdx = await readFile(
        "src/content/docs/aulas/" + id + ".mdx",
        "utf8",
      );
      expect(await readFile(await artifact.path(), "utf8")).toEqual(
        mdx.split("```python\n")[1].split("```")[0],
      );
      await expect(page.locator(".chapters [aria-current]")).toContainText(
        title,
      );
      await page.getByRole("button", { name: "Mostrar resposta" }).click();
      await page.getByRole("button", { name: "Lembrei" }).click();
      await experiment(page.locator("#sim-" + id + "-1"), id);
      await page.getByRole("button", { name: "Favoritar" }).click();
      await page.locator("textarea").fill("Hipótese " + id);
      await page.getByRole("button", { name: "Marcar como concluída" }).click();
      for (const round of [0, 1]) {
        await page
          .getByRole("button", {
            name: round ? "Refazer prova" : "Iniciar prova",
          })
          .click();
        const items = page.locator(".quiz fieldset");
        await expect(items).toHaveCount(10);
        const seen = new Set<string>();
        for (const [index, row] of (await items.all()).entries()) {
          const q = (await row.locator("legend").innerText()).replace(
            /^\d+\. /,
            "",
          );
          seen.add(q);
          const entry = bank[id].find((item) => item.q === q)!;
          const correct = round === 1 || index < 7;
          await row
            .getByRole("radio", { name: entry.a[correct ? 0 : 1], exact: true })
            .check();
        }
        expect(seen.size).toBe(10);
        await page.getByRole("button", { name: "Finalizar prova" }).click();
        await expect(page.locator(".result h3")).toContainText(
          round ? "100%" : "70%",
        );
        await expect(page.locator(".result section")).toHaveCount(10);
        await expect(page.locator(".result .error")).toHaveCount(round ? 0 : 3);
      }
      await page.reload();
      await expect(page.locator("textarea")).toHaveValue("Hipótese " + id);
      const data = await page.evaluate(() =>
        JSON.parse(localStorage.getItem("it-academy:1")!),
      );
      expect(data.stars).toEqual([id]);
      expect(data.done).toEqual([id]);
      expect(data.reviews[id + "-0"].level).toBe(1);
      expect(data.history.map((t: { id: string }) => t.id)).toEqual([id, id]);
      await page.goto("desempenho/");
      await expect(
        page
          .locator(".directory section")
          .filter({ hasText: "Redes de computadores" })
          .first(),
      ).toContainText("85%");
      await expect(page.locator(".directory details")).toHaveCount(2);
      expect(errors).toEqual([]);
    },
  );
}

test("Importação v1, fronteira e navegação de Redes sem afetar notas de Fundamentos", async ({
  page,
}) => {
  const legacy = {
    version: 1,
    last: "06",
    done: ["01", "02", "03", "04", "05", "06"],
    stars: ["02"],
    notes: { "06": "Unidades" },
    history: [
      {
        date: 1700000000000,
        id: "06",
        answers: bank["06"]
          .slice(0, 10)
          .map((q, i) => ({ ...q, choice: q.a[i < 8 ? 0 : 1] })),
      },
    ],
    reviews: { "06-0": { level: 1, due: 1700000000000 } },
  };
  await page.goto("dados/");
  const upload = page.locator("input[type=file]");
  await expect(upload).toBeEnabled();
  await upload.setInputFiles({
    name: "fundamentos.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(legacy)),
  });
  await page.getByText("Substituir meus dados").click();
  await page.goto("./");
  await expect(page.locator(".highlight a")).toHaveAttribute(
    "href",
    /aulas\/07\//,
  );
  await page.locator(".highlight a").click();
  await expect(page.locator(".chapters a")).toHaveCount(7);
  await page.locator(".finish a").first().click();
  await expect(page.locator(".lesson-head")).toContainText("Módulo 01");
  await expect(page.locator(".side-progress")).toContainText("100%");
  await page.getByRole("link", { name: "Próxima aula", exact: true }).click();
  await expect(page.locator(".side-progress")).toContainText("0 de 6");
  await page.getByRole("button", { name: "Marcar como concluída" }).click();
  await page.locator("textarea").fill("Quadros");
  await page.locator(".lesson-head a").click();
  await expect(page.locator("#m01 summary")).toContainText("6 de 6");
  await expect(page.locator("#m02 summary")).toContainText("1 de 6");
  await expect(page.locator(".road a")).toHaveCount(12);
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("it-academy:1")!),
  );
  expect(state.notes).toEqual({ "06": "Unidades", "07": "Quadros" });
  expect(state.history).toEqual(legacy.history);
  expect(state.reviews).toEqual(legacy.reviews);
  await page.keyboard.press("Control+k");
  const search = page.locator("#starlight__search");
  await search.locator("input").fill("encapsulamento");
  await search.locator('a[href*="/aulas/07/"]').first().click();
  await expect(page.locator("h1")).toHaveText(curriculum[1].lessons[0].title);
});
