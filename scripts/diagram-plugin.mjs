import { createHash } from "node:crypto";
export const filename = (src) =>
  createHash("sha256").update(src.trim()).digest("hex").slice(0, 16) + ".svg";
export function diagramPlugin({ base }) {
  return function visit(node) {
    if (node.type === "code" && node.lang === "mermaid") {
      const url = base.replace(/\/$/, "") + "/figuras/" + filename(node.value);
      Object.assign(node, {
        type: "paragraph",
        children: [
          {
            type: "link",
            url,
            children: [
              {
                type: "image",
                url,
                alt: node.meta || "Diagrama técnico da seção",
              },
              { type: "text", value: "Ampliar diagrama" },
            ],
          },
        ],
      });
    }
    node.children?.forEach(visit);
  };
}
