import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import react from "@astrojs/react";
import math from "remark-math";
import katex from "rehype-katex";
import { diagramPlugin } from "./scripts/diagram-plugin.mjs";
const base = process.env.SITE_BASE || "/Estudafae";
const component = (name) => "./src/components/" + name + ".astro";
export default defineConfig({
  site: process.env.SITE_ORIGIN || "https://faegod.github.io",
  base,
  trailingSlash: "always",
  markdown: {
    // O MDX herda a configuração explícita do Astro ao compilar tabelas.
    gfm: true,
    remarkPlugins: [math, [diagramPlugin, { base }]],
    rehypePlugins: [katex],
  },
  integrations: [
    react(),
    starlight({
      title: "IT Academy",
      defaultLocale: "root",
      locales: { root: { label: "Português", lang: "pt-BR" } },
      favicon: "/logo.svg",
      customCss: ["./src/styles.css"],
      components: {
        PageFrame: component("Frame"),
        TwoColumnContent: component("Pass"),
        ContentPanel: component("Pass"),
        MarkdownContent: component("Content"),
        PageTitle: component("Pass"),
        Footer: component("Pass"),
      },
      expressiveCode: { themes: ["github-dark"] },
    }),
  ],
});
