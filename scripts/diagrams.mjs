import { chromium } from "@playwright/test";
import { globSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { filename } from "./diagram-plugin.mjs";
mkdirSync("public/figuras", { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN,
});
try {
  const page = await browser.newPage();
  await page.addScriptTag({ path: "node_modules/mermaid/dist/mermaid.min.js" });
  await page.evaluate(() =>
    window.mermaid.initialize({
      startOnLoad: false,
      theme: "base",
      flowchart: {
        htmlLabels: false,
        useMaxWidth: false,
        nodeSpacing: 24,
        rankSpacing: 36,
        padding: 9,
      },
      themeVariables: {
        fontFamily: "sans-serif",
        primaryColor: "#e1efff",
        primaryTextColor: "#0a2343",
        primaryBorderColor: "#2865b5",
        lineColor: "#416793",
      },
    }),
  );
  for (const path of globSync("src/content/docs/**/*.mdx")) {
    for (const [, src] of readFileSync(path, "utf8").matchAll(
      /\x60{3}mermaid[^\n]*\n([\s\S]*?)\x60{3}/g,
    )) {
      const svg = await page.evaluate(
        async (src) => (await window.mermaid.render("flow", src)).svg,
        src,
      );
      writeFileSync("public/figuras/" + filename(src), svg);
    }
  }
} finally {
  await browser.close();
}
