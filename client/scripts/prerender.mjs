// Postbuild: escribe la portada renderizada con React (paquete SSR de dist-ssr/) en
// dist/index.html para los rastreadores que no ejecutan JavaScript. Si no hay paquete SSR,
// usa el shell mínimo de static-shell.mjs. Antes copia el shell vacío a dist/spa.html, al
// que vercel.json reescribe las rutas de la app para que no muestren la portada antes del JS.
// Uso: node scripts/prerender.mjs <dist dir>
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { injectShell } from "./static-shell.mjs";

// El paquete SSR deja los estilos de Emotion dentro del body; se suben al <head> sin duplicados.
export function splitPrerenderedApp(rawHtml) {
  const styles = new Set();
  const body = rawHtml.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (_, css) => {
    if (css) styles.add(css);
    return "";
  });
  return { body, head: styles.size ? `<style data-prerender>${[...styles].join("")}</style>` : "" };
}

export function injectApp(shellHtml, appHtml) {
  if (!shellHtml.includes('<div id="root"></div>')) throw new Error('prerender: empty <div id="root"></div> not found');
  const { body, head } = splitPrerenderedApp(appHtml);
  if ((body.match(/<h1\b/g) ?? []).length !== 1) throw new Error("prerender: expected one h1");
  return shellHtml.replace("</head>", `${head}</head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

const dist = process.argv[2];
if (dist) {
  const indexPath = resolve(dist, "index.html");
  const ssrEntry = resolve(dist, "../dist-ssr/entry-server.js");
  const shell = readFileSync(indexPath, "utf8");
  copyFileSync(indexPath, resolve(dist, "spa.html"));
  if (existsSync(ssrEntry)) {
    const { render } = await import(pathToFileURL(ssrEntry).href);
    writeFileSync(indexPath, injectApp(shell, render()));
    console.log("prerender: landing rendered into dist/index.html; SPA shell in dist/spa.html");
  } else {
    writeFileSync(indexPath, injectShell(shell));
    console.warn("prerender: no SSR bundle, wrote the minimal static shell");
  }
}
