import { load } from "cheerio";
import { globSync, readFileSync, existsSync } from "node:fs";
const base = (process.env.SITE_BASE || "/Estudafae").replace(/\/$/, "") + "/";
const files = globSync("dist/**/*.html");
const docs = new Map(files.map((f) => [f, load(readFileSync(f, "utf8"))]));
let count = 0;
for (const [f, $] of docs) {
  const route =
    "https://local.test" + base + f.slice(5).replace(/index\.html$/, "");
  for (const el of $(
    "a[href],img[src],link[href],script[src],astro-island[component-url]",
  )) {
    const ref =
      el.attribs.href || el.attribs.src || el.attribs["component-url"];
    if (!ref) continue;
    const u = new URL(ref, route);
    if (u.origin !== "https://local.test") continue;
    const path =
      "dist/" +
      decodeURIComponent(u.pathname.slice(base.length)) +
      (u.pathname.endsWith("/") ? "index.html" : "");
    const id = decodeURIComponent(u.hash.slice(1));
    if (
      !u.pathname.startsWith(base) ||
      !existsSync(path) ||
      (id &&
        docs.has(path) &&
        !docs
          .get(path)("[id]")
          .toArray()
          .some((n) => n.attribs.id === id))
    )
      throw Error(f + " → " + ref);
    count++;
  }
}
console.log(
  count + " destinos internos verificados em " + files.length + " páginas.",
);
