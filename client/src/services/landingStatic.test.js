import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const clientRoot = new URL("../../", import.meta.url);

async function readClientFile(path) {
  return readFile(new URL(path, clientRoot), "utf8");
}

test("landing page contains public project, capability, privacy, and CTA content", async () => {
  const landing = await readClientFile("src/pages/LandingPage.jsx");

  assert.match(landing, /Garmin Dashboard/);
  assert.match(landing, /actividad/i);
  assert.match(landing, /salud/i);
  assert.match(landing, /entrenamiento/i);
  assert.match(landing, /rutas/i);
  assert.match(landing, /MFA/);
  assert.match(landing, /React 19/);
  assert.match(landing, /Vite 8/);
  assert.match(landing, /Material UI/);
  assert.match(landing, /Leaflet/);
  assert.match(landing, /no es un producto oficial de Garmin/i);
  assert.match(landing, /github\.com\/legongoraek\/dashboard-garmin/);
});

test("landing page does not offer a public login CTA", async () => {
  const landing = await readClientFile("src/pages/LandingPage.jsx");
  assert.doesNotMatch(landing, /\/login/);
  assert.match(landing, /una única cuenta de Garmin/i);
  assert.match(landing, /hasSession && \(/);
});

test("landing page does not import authenticated data services", async () => {
  const landing = await readClientFile("src/pages/LandingPage.jsx");
  assert.doesNotMatch(landing, /garminApi/);
  assert.doesNotMatch(landing, /heatmapData/);
});

test("Vercel rewrites every application route, and only those, to the empty SPA shell", async () => {
  const { rewrites } = JSON.parse(await readClientFile("vercel.json"));
  const app = await readClientFile("src/App.jsx");
  const patterns = rewrites.map(({ source }) =>
    new RegExp(`^${source.replace(/:\w+(\([^)]*\))?/g, (_, group) => group ?? "[^/]+")}$`),
  );
  const isRewritten = (path) => patterns.some((pattern) => pattern.test(path));
  const routes = [...app.matchAll(/path="(\/[^"]+)"/g)].map(([, path]) => path.replace(":id", "123"));

  assert.ok(routes.length > 0);
  for (const route of routes) assert.ok(isRewritten(route), `vercel.json does not serve ${route}`);
  assert.ok(!isRewritten("/no-existe"));
  assert.ok(rewrites.every(({ destination }) => destination === "/spa.html"));
});
